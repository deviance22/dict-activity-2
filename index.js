import "dotenv/config";
import express from "express";
import path from "path";

const app = express();
const port = process.env.PORT || 3000;
const filePath = path.resolve("./public");

app.use(express.static(filePath));

app.get("/", (req, res) => {
  res.sendFile(path.join(filePath, "index.html"));
});

app.listen(port, () => {
  console.log(`Dictionary Activity Service is running on port ${port}`);
});
export default app;
