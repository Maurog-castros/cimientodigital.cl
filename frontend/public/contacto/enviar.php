<?php
// Recibe el formulario de /contacto/ y lo envía por correo desde el hosting.
declare(strict_types=1);

// scripts/deploy.py reemplaza esta marca: el repositorio es público y el correo no debe quedar en él.
const DESTINO = '__CORREO_CONTACTO__';
const REMITENTE = 'no-responder@cimientodigital.cl';
const MAXIMO_POR_HORA = 5;

function responder(int $codigo, string $texto): never
{
    http_response_code($codigo);
    header('Content-Type: text/plain; charset=utf-8');
    header('Cache-Control: no-store');
    exit($texto);
}

/** Texto de un campo, en una sola línea salvo que se pida lo contrario. */
function campo(string $nombre, int $maximo, bool $lineas = false): string
{
    $valor = $_POST[$nombre] ?? '';
    if (!is_string($valor) || !preg_match('//u', $valor)) {
        responder(422, 'Revisa los datos del formulario.');
    }
    $valor = str_replace(["\r\n", "\r"], "\n", $valor);
    $valor = trim((string) preg_replace($lineas ? '/[^\P{C}\n\t]/u' : '/\p{C}+/u', ' ', $valor));
    // El navegador ya limita el largo; el margen evita rechazar por diferencias al contar.
    if (strlen($valor) > $maximo * 4) {
        responder(422, 'El texto es demasiado largo.');
    }
    return $valor;
}

/** Cuenta los envíos de la última hora desde la misma dirección. */
function excedido(): bool
{
    $archivo = sys_get_temp_dir() . '/contacto-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? ''));
    $f = @fopen($archivo, 'c+');
    if (!$f) {
        return false;
    }
    flock($f, LOCK_EX);
    $previos = json_decode((string) stream_get_contents($f), true);
    $recientes = array_values(array_filter(is_array($previos) ? $previos : [], fn($t) => $t > time() - 3600));
    $excedido = count($recientes) >= MAXIMO_POR_HORA;
    if (!$excedido) {
        $recientes[] = time();
    }
    ftruncate($f, 0);
    rewind($f);
    fwrite($f, json_encode($recientes));
    fclose($f);
    return $excedido;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(405, 'Método no permitido.');
}
$origen = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origen !== '' && preg_replace('#^https?://#', '', $origen) !== ($_SERVER['HTTP_HOST'] ?? '')) {
    responder(403, 'Origen no permitido.');
}

$nombre = campo('nombre', 100);
$correo = campo('correo', 254);
$empresa = campo('empresa', 100);
$mensaje = campo('mensaje', 4000, true);

if (campo('sitio_web', 200) !== '') {
    responder(201, 'Recibimos tu mensaje.');
}
if ($nombre === '' || $mensaje === '') {
    responder(422, 'Escribe tu nombre y un mensaje.');
}
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    responder(422, 'Revisa tu correo: no parece válido.');
}
if (!filter_var(DESTINO, FILTER_VALIDATE_EMAIL)) {
    error_log('Contacto: falta configurar el correo de destino');
    responder(500, 'El formulario no está disponible.');
}
if (excedido()) {
    responder(429, 'Recibimos varios mensajes tuyos. Intenta en una hora o escríbenos por WhatsApp.');
}

$asunto = mb_encode_mimeheader("Contacto web: $nombre", 'UTF-8', 'B', "\r\n", 9);
$cuerpo = "Nombre: $nombre\nCorreo: $correo\nEmpresa: " . ($empresa ?: '-') . "\n\n$mensaje\n";
$enviado = mail(DESTINO, $asunto, chunk_split(base64_encode($cuerpo)), [
    'From' => 'Cimiento Digital <' . REMITENTE . '>',
    'Reply-To' => $correo,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
], '-f' . REMITENTE);

$enviado
    ? responder(201, 'Recibimos tu mensaje. Te responderemos por correo.')
    : responder(500, 'No pudimos enviar tu mensaje.');
