const executionService = require('../services/execution.service');

// GET /health: el orquestador está levantado
function health(req, res) {
    res.status(200).json({
        status: 'ok',
        service: 'orchestrator-service'
    });
}

// POST /executions: ejecutar el flujo completo
async function createExecution(req, res) {
    try {
        const result = await executionService.execute();
        res.status(200).json(result);
    } catch (error) {
        // 502 / 504: error en acquisition o prediction
        if (error.status) {
            console.error(`[execution] ${error.status} ${error.message}`);
            return res.status(error.status).json({ message: error.message });
        }

        // 500: error inesperado en el propio orquestador
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    health,
    createExecution
};
