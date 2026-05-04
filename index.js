import express from "express";

const app = express();

app.get("/", (req,res) =>{
  res.send("Bienvenido a mi primera API con Node JS - Ing Software con IA");
});
app.listen(3000, () =>{
  console.log("El servidor está escuchando en el puerto 3000");
});