# 📦 Entregas API (Spring Boot + PostgreSQL)

API REST para gestionar entregas con código de seguimiento y estados
(`PENDIENTE → EN_RUTA → ENTREGADA / CANCELADA`).

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/entregas` | Crear entrega |
| GET | `/api/entregas?estado=EN_RUTA` | Listar (filtro opcional) |
| GET | `/api/entregas/{id}` | Obtener por id |
| GET | `/api/entregas/seguimiento/{codigo}` | Rastrear por código |
| PUT | `/api/entregas/{id}` | Actualizar |
| PATCH | `/api/entregas/{id}/estado` | Cambiar estado `{"estado":"EN_RUTA"}` |
| DELETE | `/api/entregas/{id}` | Eliminar |

Swagger: `/swagger-ui.html` · Health: `/actuator/health`

## Ejemplo
```json
POST /api/entregas
{ "destinatario": "Ana Gómez", "direccion": "Cra 14 #10-20", "ciudad": "Armenia",
  "telefono": "3001234567", "descripcion": "Paquete frágil", "repartidor": "Carlos" }
```

## Correr local
```bash
docker run -d --name pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=entregas -p 5432:5432 postgres:16
mvn spring-boot:run
```

## Desplegar en Railway
1. Sube este proyecto a un repo de GitHub.
2. En Railway: **New Project → Deploy from GitHub repo** (detecta el `Dockerfile`).
3. En el mismo proyecto: **+ New → Database → PostgreSQL**.
4. En tu servicio Spring Boot → **Variables** → agrega referencias al Postgres:
   - `PGHOST` = `${{Postgres.PGHOST}}`
   - `PGPORT` = `${{Postgres.PGPORT}}`
   - `PGDATABASE` = `${{Postgres.PGDATABASE}}`
   - `PGUSER` = `${{Postgres.PGUSER}}`
   - `PGPASSWORD` = `${{Postgres.PGPASSWORD}}`
5. **Settings → Networking → Generate Domain**. Abre `https://TU-DOMINIO/swagger-ui.html`.

> Railway define `PORT` automáticamente; la app ya lo usa.
