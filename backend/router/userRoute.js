const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const { getUsers, getUserById, deleteUser } = require('../controllers/userController');
router.use(auth);
router.get('/', role('admin'), getUsers);
router.get('/:id', getUserById);
router.delete('/:id', role('admin'), deleteUser);
module.exports = router;
