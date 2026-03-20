const express = require('express');
const router = express.Router();
const db = require('../db');


// 🔹 GET todos los eventos
router.get('/', (req, res) => {
  db.query('SELECT * FROM eventos', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


// 🔹 GET evento por ID
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM eventos WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});


// 🔹 POST crear evento
router.post('/', (req, res) => {
  const { titulo, descripcion, fecha, hora, lugar, usuario_id } = req.body;

  const sql = `
    INSERT INTO eventos (titulo, descripcion, fecha, hora, lugar, usuario_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [titulo, descripcion, fecha, hora, lugar, usuario_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Evento creado', id: result.insertId });
  });
});


// 🔹 PUT actualizar evento
router.put('/:id', (req, res) => {
  const { titulo, descripcion, fecha, hora, lugar } = req.body;

  const sql = `
    UPDATE eventos 
    SET titulo=?, descripcion=?, fecha=?, hora=?, lugar=? 
    WHERE id=?
  `;

  db.query(sql, [titulo, descripcion, fecha, hora, lugar, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Evento actualizado' });
  });
});


// 🔹 DELETE eliminar evento
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM eventos WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Evento eliminado' });
  });
});

module.exports = router;