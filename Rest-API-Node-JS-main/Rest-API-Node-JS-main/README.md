# Rest API (Node.js)

Quick notes to get this project running locally.

Required environment variables
- Create a file named `.env` at the project root and add at least:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

You can start from `.env.example` in the repo.

Install and run

```powershell
cd c:\backend\Rest-API-Node-JS-main\Rest-API-Node-JS-main
npm install
npm start
```

Notes
- The server will try to connect to MongoDB before listening; if `MONGO_URI` is missing or invalid the process will exit with an error message.
- If you only want to run without a DB, you can set a dummy URI, but API routes that access the DB will fail.