const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('./db');

const { JWT_SECRET, JWT_EXPIRATION } = process.env;

// Register new user
async function register(req, res) {
  const { email, password } = req.body;
  
  // Check if user already exists
  const existingUser = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  if (existingUser.rows.length > 0) return res.status(400).json({ message: 'User already exists' });
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Insert new user
  const newUser = await pool.query('INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *', [email, hashedPassword]);
  const userId = newUser.rows[0].id;
  
  // Assign default role (e.g., 'user')
  const defaultRole = await pool.query('SELECT id FROM roles WHERE name = $1', ['user']);
  await pool.query('INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2)', [userId, defaultRole.rows[0].id]);

  res.status(201).json({ message: 'User registered successfully' });
}

// Login user
async function login(req, res) {
  const { email, password } = req.body;

  const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  if (user.rows.length === 0) return res.status(400).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.rows[0].password);
  if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

  // Generate JWT token
  const roles = await pool.query('SELECT r.name FROM roles r JOIN user_roles ur ON ur.role_id = r.id WHERE ur.user_id = $1', [user.rows[0].id]);
  const userRoles = roles.rows.map(role => role.name);

  const token = jwt.sign({ userId: user.rows[0].id, roles: userRoles }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
  
  res.json({ token });
}

module.exports = { register, login };