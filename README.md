# orchestrator-service

Orquestador del sistema de predicción de consumo eléctrico. Coordina los otros dos microservicios:

1. `POST acquisition-service:3001/samples` → obtiene datos nuevos de KUNNA y genera las 7 features.
2. `POST prediction-service:3002/predictions` → ejecuta el modelo con esas features.
3. Devuelve una respuesta compacta para el frontend.

## Endpoints

| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/health` | `200 { status, service }` |
| POST | `/executions` | `200 { dataId, predictionId, prediction, timestamp }` |

Errores: `502` si acquisition o prediction fallan, `504` si el flujo supera `EXECUTION_TIMEOUT_MS` y `500` ante errores inesperados.

## Despliegue con Docker Compose

Los tres repositorios deben estar clonados en la misma carpeta:

```
practica3/
├── acquisition-service/   (con su fichero .env)
├── prediction-service/
└── orchestrator-service/
```

Desde `orchestrator-service/`:

```bash
docker compose up -d --build   # construir y arrancar todo
docker compose ps              # estado de los contenedores
docker compose logs -f         # ver los logs
docker compose down            # parar
```

| Servicio | Puerto |
|---|---|
| orchestrator-service | 8080 |
| acquisition-service | 3001 |
| prediction-service | 3002 |
| mongo | 27017 |

## Ejecución local (sin Docker)

```bash
cp .env.example .env
npm install
npm run dev
```
