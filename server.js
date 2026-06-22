const express = require("express");

const app = express();
app.get("/", (_req, res) => res.send("node-yarn-lock"));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on ${port}`));
