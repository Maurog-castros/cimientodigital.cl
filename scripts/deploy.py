"""Publish static files over FTPS, only inside the folder of the branch."""
import ftplib
import hashlib
import io
import os
import re
import ssl
import time
from pathlib import Path
from urllib.request import Request, urlopen

branch = os.environ["GITHUB_REF_NAME"]
domain = {"main": "cimientodigital.cl", "preview": "preview.cimientodigital.cl"}[branch]
# La cuenta FTPS ve todo el hosting. El despliegue trabaja solo en esta carpeta.
folder = {"main": "/public_html", "preview": "/preview.cimientodigital.cl"}[branch]
if not all(os.environ.get(k) for k in ("DEPLOY_USER", "DEPLOY_PASSWORD")):
    raise SystemExit(f"Faltan los secretos FTPS del entorno {branch}")
correo = os.environ.get("CONTACT_EMAIL", "").strip()
if not re.fullmatch(r"[\w.+-]+@[\w-]+(\.[\w-]+)+", correo):
    raise SystemExit(f"Falta CONTACT_EMAIL, o no es un correo, en el entorno {branch}")
sha = os.environ["GITHUB_SHA"]
root = Path("frontend/out") if Path("frontend/package.json").exists() else Path("public")
index = root / "index.html"
html = index.read_bytes().replace(b"__REVISION__", sha.encode())
if sha.encode() not in html:
    raise ValueError("Falta la revisión de la portada")
# La vista previa nunca se indexa y producción nunca sale con marcas de borrador.
if (b"noindex" in html) != (branch == "preview"):
    raise ValueError(f"Indexación incorrecta para {branch}")
if branch == "main" and (b"Vista previa" in html or b"Pendiente:" in html):
    raise ValueError("La portada tiene contenido sin terminar")

def verify(path, data):
    # Justo después del rename, LiteSpeed puede responder unos segundos con la copia anterior.
    url = f"https://{domain}/{path}?revision={sha}"
    request = Request(url, headers={"Cache-Control": "no-cache", "Pragma": "no-cache"})
    for attempt in range(6):
        if attempt:
            time.sleep(2 * attempt)
        with urlopen(request, timeout=30) as response:
            served = response.read()
        if served == data:
            print("Verificado", domain, path, sha, flush=True)
            return
        print(
            f"Intento {attempt + 1}: {path} sirve {len(served)} bytes "
            f"({hashlib.sha256(served).hexdigest()[:12]}), se esperaban {len(data)} "
            f"({hashlib.sha256(data).hexdigest()[:12]})",
            flush=True,
        )
    raise RuntimeError(f"Contenido distinto en {domain}/{path}")


def upload(path, data):
    temp = f"{path}.{sha}.tmp"
    ftp.storbinary("STOR " + temp, io.BytesIO(data))
    check = io.BytesIO()
    ftp.retrbinary("RETR " + temp, check.write)
    if check.getvalue() != data:
        raise RuntimeError(f"Transferencia incompleta de {path}")
    ftp.rename(temp, path)


with ftplib.FTP_TLS(context=ssl.create_default_context(), timeout=30) as ftp:
    ftp.connect("powercp4.zglobalhost.com")
    ftp.login(os.environ["DEPLOY_USER"], os.environ["DEPLOY_PASSWORD"])
    ftp.prot_p()
    ftp.cwd(folder)
    # Check the account root before writing, even if credentials were exchanged.
    marker = io.BytesIO()
    ftp.retrbinary("RETR .ir-target", marker.write)
    if marker.getvalue().decode().strip() != domain:
        raise RuntimeError("La carpeta FTPS no corresponde a esta rama")
    for source in sorted(root.rglob("*")):
        if source.is_symlink() or source.name.startswith("."):
            raise ValueError(source)
        if source == index:
            continue
        path = source.relative_to(root).as_posix()
        if source.is_dir():
            try:
                ftp.mkd(path)
            except ftplib.error_perm:
                ftp.cwd(path)
                ftp.cwd(folder)
            continue
        data = source.read_bytes()
        if source.suffix == ".php":
            data = data.replace(b"__CORREO_CONTACTO__", correo.encode())
        upload(path, data)
        if source.suffix in (".js", ".css", ".png"):
            verify(path, data)
    upload("index.html", html)
    verify("", html)
