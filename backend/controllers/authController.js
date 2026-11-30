const db = require('../utils/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!name || name.length > 100) return res.status(400).json({ message: 'Name is required (maximum 100 characters)' });
    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 190) return res.status(400).json({ message: 'Please provide a valid email address' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters' });

    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'An account with this email already exists' });
    const hash = await bcrypt.hash(password, 12);
    const [result] = await db.execute('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, hash, 'student']);
    res.status(201).json({ message: 'Account created successfully', user: { id: result.insertId, name, email, role: 'student' } });
  } catch (error) { next(error); }
};

exports.login = async (req, res, next) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const [rows] = await db.execute('SELECT id, name, email, password, role FROM users WHERE email = ?', [email]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid email or password' });
    const user = rows[0];
    if (!(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid email or password' });
    const secret = process.env.JWT_SECRET;
    if (!secret) return res.status(500).json({ message: 'Server authentication is not configured' });
    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
    delete user.password;
    res.json({ message: 'Login successful', token, user });
  } catch (error) { next(error); }
};
