// const catme = require('cat-me'); 

// console.log(catme());


const express = require('express');
const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello Backend 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



app.get("/api",(req,res)=>{
    res.json({"message":"Hello from the backend!"})
})