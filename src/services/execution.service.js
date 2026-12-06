const crypto = require('crypto');
const acquisitionService = require('./acquisition.service');
const predictionService = require('./prediction.service');

// Tiempo máximo para el flujo completo (adquisición + predicción)
const EXECUTION_TIMEOUT_MS = Number(process.env.EXECUTION_TIMEOUT_MS) || 20000;

// Flujo completo: datos nuevos de acquisition → predicción → respuesta compacta
async function execute() {
    const correlationId = crypto.randomUUID();
    const options = {
        correlationId,
        signal: AbortSignal.timeout(EXECUTION_TIMEOUT_MS)
    };

    console.log(`[execution] inicio correlationId=${correlationId}`);

    // 1. Obtener una muestra nueva
    const sample = await acquisitionService.createSample(options);
    console.log(`[execution] muestra dataId=${sample.dataId} features=${JSON.stringify(sample.features)}`);

    // 2. Pedir la predicción con esas features
    const result = await predictionService.predict(
        sample.features,
        {
            featureCount: sample.featureCount,
            dataId: sample.dataId,
            source: 'orchestrator',
            correlationId
        },
        options
    );
    console.log(`[execution] predicción predictionId=${result.predictionId} prediction=${result.prediction}`);

    // 3. Respuesta para el frontend
    return {
        dataId: sample.dataId,
        predictionId: result.predictionId,
        prediction: result.prediction,
        timestamp: result.timestamp
    };
}

module.exports = {
    execute
};
