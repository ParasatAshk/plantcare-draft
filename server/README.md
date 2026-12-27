# PlantCare

PlantCare is a small web app that keeps a list of your plants and tells you how often to water each one.

**Team:** Parasat (GitHub: [ParasatAshk](https://github.com/ParasatAshk))

## How to run

You need **Node.js 22 or newer** (tested on Node.js 24).

```bash
cd server
npm ci
npm run dev
```

The server starts on **http://localhost:3000**. Open this address in the browser to use the app.

- `npm run dev` starts the server and restarts it on every save.
- `npm start` starts the server without restarting.
- To use another port, set `PORT`, for example `PORT=4000 npm start`.

The data is kept in memory, so it goes back to the 3 starting plants every time the server restarts.

## Endpoints

A plant looks like this:

```json
{ "id": 1, "name": "Monstera", "location": "living room", "waterEveryDays": 7, "needsSun": true }
```

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/plants` | none. Optional query: `location`, `limit` | 200 | 400 (bad `limit`) |
| GET | `/api/plants/:id` | none | 200 | 400 (bad id), 404 |
| POST | `/api/plants` | `name`, `location`, `waterEveryDays`, `needsSun` (optional) | 201 | 400 |
| PUT | `/api/plants/:id` | `name`, `location`, `waterEveryDays`, `needsSun` (optional) | 200 | 400, 404 |
| DELETE | `/api/plants/:id` | none | 204 | 400 (bad id), 404 |

Rules for the body:

- `name` and `location` must be non-empty strings.
- `waterEveryDays` must be a whole number bigger than 0.
- `needsSun` is optional. If it is sent, it must be `true` or `false`.

Any unknown route returns 404. An unexpected server problem returns 500. Every error is JSON: `{ "message": "..." }`.

## Folder structure

```
server/
  src/
    app.js         builds the Express app and connects all middleware and routes
    server.js      starts the app on the port
    routes/        connects URLs to controller functions
    controllers/   reads the request, checks the data and sends the response
    models/        keeps the plants array and the functions that change it
    middleware/    logger, id check, 404 handler and error handler
```

The `client/` folder next to `server/` is the web page. The server sends it with `express.static`.

## Example

```bash
curl -X POST http://localhost:3000/api/plants \
  -H "Content-Type: application/json" \
  -d '{"name":"Fern","location":"hall","waterEveryDays":3}'
```

Response (201 Created):

```json
{"id":4,"name":"Fern","location":"hall","waterEveryDays":3,"needsSun":false}
```

If a field is wrong, the server answers 400:

```bash
curl -X POST http://localhost:3000/api/plants \
  -H "Content-Type: application/json" \
  -d '{"name":"Fern","location":"hall","waterEveryDays":"x"}'
```

```json
{"message":"waterEveryDays must be a positive whole number"}
```
