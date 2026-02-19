const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const {
  addUser,
  findUserByEmail,
  findUserById,
  updateUser,
  deleteUser,
  getUsersByRole,
  generateToken,
} = require('./authController');

const getAll = async (req, res) => {
  const professors = getUsersByRole('professor')
    .map((p) => ({
      id: p.id,
      name: p.name,
      email: p.email,
      role: p.role,
      createdAt: p.createdAt,
    }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({
    success: true,
    data: { professors },
  });
};

const getById = async (req, res) => {
  const { id } = req.params;
  const professor = findUserById(id);

  if (!professor || professor.role !== 'professor') {
    return res.status(404).json({
      success: false,
      error: { message: 'Professor não encontrado' },
    });
  }

  res.json({
    success: true,
    data: {
      professor: {
        id: professor.id,
        name: professor.name,
        email: professor.email,
        role: professor.role,
        createdAt: professor.createdAt,
      },
    },
  });
};

const create = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: { message: 'Nome, email e senha são obrigatórios' },
      });
    }

    if (findUserByEmail(email)) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email já cadastrado' },
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const professor = addUser({
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      role: 'professor',
      createdAt: new Date(),
    });

    const token = generateToken(professor);

    res.status(201).json({
      success: true,
      data: {
        professor: {
          id: professor.id,
          name: professor.name,
          email: professor.email,
          role: professor.role,
        },
        token,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao criar professor' },
    });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    const professor = findUserById(id);
    if (!professor || professor.role !== 'professor') {
      return res.status(404).json({
        success: false,
        error: { message: 'Professor não encontrado' },
      });
    }

    if (email && email !== professor.email && findUserByEmail(email)) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email já cadastrado' },
      });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const updated = updateUser(id, updateData);

    res.json({
      success: true,
      data: {
        professor: {
          id: updated.id,
          name: updated.name,
          email: updated.email,
          role: updated.role,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao atualizar professor' },
    });
  }
};

const remove = async (req, res) => {
  const { id } = req.params;

  const professor = findUserById(id);
  if (!professor || professor.role !== 'professor') {
    return res.status(404).json({
      success: false,
      error: { message: 'Professor não encontrado' },
    });
  }

  deleteUser(id);

  res.json({
    success: true,
    data: { message: 'Professor removido com sucesso' },
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
