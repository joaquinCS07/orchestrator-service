const cors = require("cors");
const express = require('express');
const orchestratorRoutes = require('./routes/orchestrator.routes');

const app = express();

// Permitir peticiones desde otros orígenes (el frontend se sirve desde otro puerto)
app.use(cors());

// Registrar cada petición en la terminal: método, ruta, código y tiempo
app.use((req, res, next) => {
    const inicio = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - inicio} ms)`);
    });
    next();
});

// Middleware para interpretar peticiones JSON
app.use(express.json());

// Registrar rutas
app.use('/', orchestratorRoutes);

// JSON mal formado en el body → 400
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'El body no es un JSON válido' });
    }
    next(err);
});

module.exports = app;
