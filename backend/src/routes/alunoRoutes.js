const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');

router.use(authMiddleware);
router.use(roleMiddleware('aluno'));

router.get('/', alunoController.getAll);
router.get('/:id', alunoController.getById);
router.post('/', alunoController.create);
router.put('/:id', alunoController.update);
router.delete('/:id', alunoController.remove);

module.exports = router;
