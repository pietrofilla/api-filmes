import express from "express";
import cors from "cors";
import routes from "./routes/routes.js";

const app = express();

app.use(express.json()); // MUITO IMPORTANTE
app.use(cors());

app.use(routes);

app.get("/", (req, res) => {
  res.send("API Filmes rodando!!!");
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});