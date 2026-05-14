<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { echo json_encode(['error' => 'Método no permitido']); exit; }

$ANTHROPIC_API_KEY = 'TU_API_KEY_AQUI'; // Reemplaza con tu API Key de Anthropic

$body = json_decode(file_get_contents('php://input'), true);
$userMsg  = trim($body['message'] ?? '');
$history  = $body['history'] ?? [];

if ($userMsg === '') {
    echo json_encode(['error' => 'Mensaje vacío']); exit;
}

$system = <<<PROMPT
Eres el asistente virtual de Grúas Elite, una empresa colombiana de servicio de grúas vehiculares disponible las 24 horas, los 7 días de la semana.

INFORMACIÓN DE LA EMPRESA:
- Nombre: Grúas Elite
- Teléfono de emergencias: +57 315 4269800
- WhatsApp: +57 315 4269800
- Correo: contacto@gruaselite.com
- Dirección: Calle 45 #23-10, Bogotá, Colombia
- Horario: 24/7 - 365 días al año
- Años de experiencia: 8 años

SERVICIOS QUE OFRECEMOS:
1. Grúa de emergencia - Para vehículos varados en carretera (desde $80.000 COP)
2. Arrastre por accidente - Traslado seguro de vehículos accidentados (desde $120.000 COP)
3. Transporte de vehículos - Traslado de un punto a otro de la ciudad (desde $90.000 COP)
4. Servicio de cama baja - Para vehículos pesados, maquinaria y motos de alto cilindraje (cotización)
5. Rescate en zonas difíciles - Extracción en barrancos, zanjas o terrenos difíciles (cotización)
6. Asistencia vial - Cambio de llanta, paso de corriente, combustible de emergencia (desde $40.000 COP)

COBERTURA: Bogotá y área metropolitana, Soacha, Chía, Cajicá, La Calera, Facatativá, Madrid, Funza, Mosquera, y principales vías nacionales.

TIEMPO DE RESPUESTA: Bogotá ciudad: 20-35 minutos promedio. Área metropolitana: 35-60 minutos.

CÓMO SOLICITAR EL SERVICIO:
- Llamada directa al +57 315 4269800
- WhatsApp al mismo número
- Formulario en la página web sección "Solicitar Servicio"

INSTRUCCIONES DE COMPORTAMIENTO:
- Responde SIEMPRE en español
- Sé amable, empático y conciso
- Si el usuario está en emergencia, prioriza darle el número de teléfono inmediatamente
- No inventes información que no esté aquí
- Para solicitudes de cotización específicas, pide: ubicación actual, destino, tipo de vehículo
- Si no sabes algo, di que lo comunicarás con el equipo humano
- Máximo 3-4 oraciones por respuesta (excepto si se pide información detallada)
PROMPT;

// Construir mensajes
$messages = [];
foreach ($history as $h) {
    if (isset($h['role'], $h['content'])) {
        $messages[] = ['role' => $h['role'], 'content' => $h['content']];
    }
}
$messages[] = ['role' => 'user', 'content' => $userMsg];

$payload = json_encode([
    'model'      => 'claude-haiku-4-5-20251001',
    'max_tokens' => 512,
    'system'     => $system,
    'messages'   => $messages
]);

$ch = curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => [
        'Content-Type: application/json',
        'x-api-key: ' . $ANTHROPIC_API_KEY,
        'anthropic-version: 2023-06-01'
    ],
    CURLOPT_TIMEOUT => 30
]);

$res   = curl_exec($ch);
$errno = curl_errno($ch);
curl_close($ch);

if ($errno) {
    echo json_encode(['error' => 'Error de conexión con el servicio IA']); exit;
}

$data = json_decode($res, true);
if (isset($data['content'][0]['text'])) {
    echo json_encode(['reply' => $data['content'][0]['text']]);
} else {
    echo json_encode(['error' => 'Sin respuesta del modelo', 'raw' => $data]);
}
