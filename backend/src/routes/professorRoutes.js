const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');

router.use(authMiddleware);
router.use(roleMiddleware('professor'));

router.get('/', professorController.getAll);
router.get('/:id', professorController.getById);
router.post('/', professorController.create);
router.put('/:id', professorController.update);
router.delete('/:id', professorController.remove);

module.exports = router;
