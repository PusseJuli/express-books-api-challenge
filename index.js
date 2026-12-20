const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());



let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "El Principito", author: "Antoine de Saint-Exupéry" },
];

let nextId = 3;

// TODO: Consigna 4 - Middleware global

const logger = (req, res, next) => {
  const start = Date.now();
  
  
  const originalJson = res.json.bind(res);
  
  res.json = function(body) {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
    return originalJson(body);
  };
  
  next();}

app.use(logger)

// TODO: Consigna 1 - GET /books

app.get("/books" , (req , res ) => {

    res.status(200).json(books)

});

// TODO: Consigna 2 - GET /books/:id

app.get("/books/:id" , (req , res ) => {

    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        return res.status(400).json("ID NO VÁLIDA");
    
        }

      const resultado = books.find(b => 

        b.id === id
      );

      if(!resultado){

        return res.status(404).json("LIBRO NO ENCONTRADO")
      }
      
      res.status(200).json(resultado);

})



// TODO: Consigna 3 - POST /books

app.post("/books" , (req,res) => {

    const {title , author} = req.body

    if(typeof title !== "string" || !title.trim()){

      return res.status(400).json("ESCRIBIR TITULO AUTOR")
    }

    if(typeof author !== "string" || !title.trim()){

      return res.status(400).json ("ESCRIBIR AUTOR VALIDO")
    }

    const newBook = {
      id: nextId,
      title , 
      author
    }
    nextId ++

    books.push(newBook)
    res.status(201).json(newBook)


}) 











app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
