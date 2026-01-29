import express from "express";
const app = express();
const PORT = 3000;


app.use(express.json());



app.get("/products", (req, res) => {
  res.json({ message: "This is the GET product path" });
});


app.post("/products", (req, res) => {
  res.json({ message: "This is the POST product path and something was added" });
});


app.put("/products", (req, res) => {
  res.json({ message: "This is the PUT product path and something was fully updated" });
});


app.patch("/products", (req, res) => {
  res.json({ message: "This is the PATCH product path and something was partially updated" });
});


app.delete("/products", (req, res) => {
  res.json({ message: "This is the DELETE product path and something was removed" });
});



app.get("/users", (req, res) => {
  res.json({ message: "This is the GET user path" });
});


app.post("/users", (req, res) => {
  res.json({ message: "This is the POST user path and something was added" });
});


app.put("/users", (req, res) => {
  res.json({ message: "This is the PUT user path and something was fully updated" });
});


app.patch("/users", (req, res) => {
  res.json({ message: "This is the PATCH user path and something was partially updated" });
});


app.delete("/users", (req, res) => {
  res.json({ message: "This is the DELETE user path and something was removed" });
});


app.listen(PORT, () => {
  console.log(`SHOPLEFT server running on http://localhost:${PORT}`);
});