const express = require('express');
const app = express();
require('dotenv').config();

const usuarios = require('./routes/usuarios');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/usuarios', usuarios);

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(process.env.PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutandose en puerto ${process.env.PORT}`);
});
