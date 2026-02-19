const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const config = require('../config');

const DATA_FILE = path.join(__dirname, '../../data/users.json');

const loadUsers = () => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.log('Erro ao carregar usuários:', error.message);
  }
  return null;
};

const saveUsers = (users) => {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.log('Erro ao salvar usuários:', error.message);
  }
};

const defaultUsers = [
  {
    id: '1',
    name: 'Professor Admin',
    email: 'professor@email.com',
    password: '',
    role: 'professor',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Aluno Teste',
    email: 'aluno@email.com',
    password: '',
    role: 'aluno',
    createdAt: new Date(),
  },
];

let users = loadUsers() || [];

const initDefaultUsers = async () => {
  if (users.length === 0) {
    const hashedPassword = await bcrypt.hash('123456', 10);
    defaultUsers[0].password = hashedPassword;
    defaultUsers[1].password = hashedPassword;
    users = defaultUsers;
    saveUsers(users);
    console.log('Usuários padrão inicializados');
  } else {
    console.log('Usuários carregados do arquivo');
  }
};

initDefaultUsers();

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email e senha são obrigatórios' },
      });
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Credenciais inválidas' },
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: { message: 'Credenciais inválidas' },
      });
    }

    const token = generateToken(user);

    res.json({
      success: true,
      data: {
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        token,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao fazer login' },
    });
  }
};

const me = async (req, res) => {
  try {
    const user = users.find((u) => u.id === req.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'Usuário não encontrado' },
      });
    }

    res.json({
      success: true,
      data: {
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao buscar usuário' },
    });
  }
};

const getUsers = () => users;

const addUser = (user) => {
  users.push(user);
  saveUsers(users);
  return user;
};

const findUserByEmail = (email) => users.find((u) => u.email === email);

const findUserById = (id) => users.find((u) => u.id === id);

const updateUser = (id, data) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...data, updatedAt: new Date() };
  saveUsers(users);
  return users[index];
};

const deleteUser = (id) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  saveUsers(users);
  return true;
};

const getUsersByRole = (role) => users.filter((u) => u.role === role);

module.exports = {
  login,
  me,
  generateToken,
  getUsers,
  addUser,
  findUserByEmail,
  findUserById,
  updateUser,
  deleteUser,
  getUsersByRole,
};
