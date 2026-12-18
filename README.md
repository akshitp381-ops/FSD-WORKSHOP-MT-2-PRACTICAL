# MT2-LABEXAM: Neighbourhood Grocery Store Application

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- grocery.mongodb.js
|-- screenshots/
```

## Part A: Express.js REST API

### Run Steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node expressApp.js
   ```
3. Expected output:
   ```text
   Express Server running at http://localhost:4000
   ```

### Endpoints

| Method | URL | Description |
| --- | --- | --- |
| `GET` | `/` | Welcome message in HTML (`200`) |
| `GET` | `/timings` | Store name and opening hours in HTML (`200`) |
| `GET` | `/items` | Get all grocery items (`200`) |
| `GET` | `/items/low-stock` | Get items with stock less than 10 (`200`) |
| `GET` | `/items/:id` | Get a single item by ID (`200`, or `404` if not found) |
| `POST` | `/items` | Add a new item (`201`, `400` on missing field or invalid price, `409` on duplicate ID) |
| `PUT` | `/items/:id` | Update item details without changing ID (`200`, or `404` if not found) |
| `DELETE` | `/items/:id` | Delete an item by ID (`200`, or `404` if not found) |

Unknown routes return `404` JSON, invalid JSON request bodies return `400` JSON, and other server errors return `500` JSON.

## Part B: MongoDB Queries

1. Start MongoDB (`mongod`) and open `mongosh` or MongoDB Compass.
2. Run the setup block in `grocery.mongodb.js` once to insert the initial items into `groceryDB.items`.
3. Run queries `Q5` to `Q9` in order from `grocery.mongodb.js`.
