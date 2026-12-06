// Cliente HTTP para llamar a los otros microservicios.
// Convierte los fallos de red en errores con código HTTP para el controlador:
//   504 → el servicio no responde a tiempo
//   502 → el servicio no está disponible o responde con un error

function httpError(status, message) {
    const error = new Error(message);
    error.status = status;
    return error;
}

async function postJson(serviceName, url, body, { signal, correlationId } = {}) {
    let response;

    try {
        response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-correlation-id': correlationId
            },
            body: JSON.stringify(body),
            signal
        });
    } catch (error) {
        if (error.name === 'TimeoutError') {
            throw httpError(504, `${serviceName} no ha respondido a tiempo`);
        }
        console.error(`Error al conectar con ${serviceName}:`, error.cause?.code || error.message);
        throw httpError(502, `No se ha podido conectar con ${serviceName}`);
    }

    let data = null;
    try {
        data = await response.json();
    } catch {
        // respuesta sin JSON: se trata abajo como error
    }

    if (!response.ok || data === null) {
        const detalle = data?.message || data?.error || `código ${response.status}`;
        throw httpError(502, `${serviceName} ha respondido con un error: ${detalle}`);
    }

    return data;
}

module.exports = {
    postJson
};
