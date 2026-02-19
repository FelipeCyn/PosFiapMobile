const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authMiddleware = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/role');

router.get('/', authMiddleware, postController.getAll);
router.get('/:id', authMiddleware, postController.getById);

router.post('/', authMiddleware, roleMiddleware('professor'), postController.create);
router.put('/:id', authMiddleware, roleMiddleware('professor'), postController.update);
router.delete('/:id', authMiddleware, roleMiddleware('professor'), postController.remove);

module.exports = router;
