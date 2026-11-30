const db = require('../utils/db');

exports.getUsers = async (_req, res, next) => {
  try { const [rows] = await db.execute('SELECT id, name, email, role, created_at FROM users ORDER BY id DESC'); res.json(rows); }
  catch (error) { next(error); }
};
exports.getUserById = async (req, res, next) => {
  try {
    const requestedId = Number(req.params.id);
    if (!Number.isInteger(requestedId) || requestedId < 1) return res.status(400).json({ message: 'Invalid user ID' });
    if (req.user.role !== 'admin' && req.user.id !== requestedId) return res.status(403).json({ message: 'You can only view your own profile' });
    const [rows] = await db.execute('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [requestedId]);
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (error) { next(error); }
};
exports.deleteUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: 'Invalid user ID' });
    const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (error) { next(error); }
};
