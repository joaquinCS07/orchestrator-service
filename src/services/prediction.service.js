const { postJson } = require('./http.client');

const PREDICTION_URL = process.env.PREDICTION_URL || 'http://localhost:3002';

// POST /predictions → { predictionId, prediction, timestamp, latencyMs }
async function predict(features, meta, options) {
    const result = await postJson(
        'prediction-service',
        `${PREDICTION_URL}/predictions`,
        { features, meta },
        options
    );

    if (!result.predictionId || typeof result.prediction !== 'number') {
        const error = new Error('prediction-service ha devuelto una predicción no válida');
        error.status = 502;
        throw error;
    }

    return result;
}

module.exports = {
    predict
};
