require('dotenv').config();

const app = require('./src/app');

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`orchestrator-service en http://localhost:${PORT}`);
    console.log('acquisition-service:', process.env.ACQUISITION_URL);
    console.log('prediction-service:', process.env.PREDICTION_URL);
});
