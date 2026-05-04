import express from "express";
import fs from "fs";

const app = express();

const readData = () =>{
  try{
    const data = fs.readFileSync("./db.json");
    return JSON.parse(data);
  } catch (error){
    console.log(error);
  }
}

const writeData = (data) =>{
  try{
    fs.writeFileSync("./db.json",JSON.stringify(data));
  } catch (error){
    console.log(error);
  }
}


app.get("/", (req,res) =>{
  res.send("Bienvenido a mi primera API con Node JS - Ing Software con IA");
});
app.get("/books", (req,res) =>{
  const data = readData();
  res.json(data.books);
});
app.listen(3000, () =>{
  console.log("El servidor está escuchando en el puerto 3000");
});