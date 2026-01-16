import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { getState } from "./state_store.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// serve UI
app.use(express.static(__dirname));

app.get("/state", (req, res) => {
  res.json(getState());
});

app.listen(3333, () => {
  console.log("🟢 Debugger running at http://localhost:3333");
});
