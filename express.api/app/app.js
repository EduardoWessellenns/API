const express = require('express');
const app = express();
const userRoutes= require('./routes/userRoutes.js')

app.use(express.json())
app.use('/api' , userRoutes);



app.get('/',(req,res) => {

});
const PORT=process.env.PORT|| 3000;
app.listen(3000, () => {
    console.log(`Servidor está rodando: https://localhost:${PORT}`);
 });