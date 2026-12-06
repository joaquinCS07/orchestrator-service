const { postJson } = require('./http.client');

const ACQUISITION_URL = process.env.ACQUISITION_URL || 'http://localhost:3001';

// POST /samples → { dataId, features, featureCount, createdAt }
async function createSample(options) {
    const sample = await postJson(
        'acquisition-service',
        `${ACQUISITION_URL}/samples`,
        {},
        options
    );

    if (!sample.dataId || !Array.isArray(sample.features)) {
        const error = new Error('acquisition-service ha devuelto una muestra no válida');
        error.status = 502;
        throw error;
    }

    return sample;
}

module.exports = {
    createSample
};
