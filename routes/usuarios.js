const express = require('express');
const router = express.Router();
const db = require('../config/db');

// RUTA PARA VER LA TABLA (Cambió de res.json a res.render)
router.get('/', (req, res) => {
    db.query('SELECT * FROM usuarios', (err, result) => {
        if(err) return res.send(err);
        res.render('index', { usuarios: result });
    });
});

// RUTA PARA AGREGAR USUARIOS
router.post('/agregar', (req, res) => {
    const { nombre, email } = req.body;
    db.query('INSERT INTO usuarios (nombre, email) VALUES (?, ?)', [nombre, email], (err, result) => {
        if(err) return res.send(err);
        res.redirect('/usuarios'); // Recarga la página para ver al nuevo usuario
    });
});

module.exports = router;
