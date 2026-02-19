const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const postRoutes = require('./postRoutes');
const professorRoutes = require('./professorRoutes');
const alunoRoutes = require('./alunoRoutes');

router.use('/auth', authRoutes);
router.use('/posts', postRoutes);
router.use('/professores', professorRoutes);
router.use('/alunos', alunoRoutes);

module.exports = router;
