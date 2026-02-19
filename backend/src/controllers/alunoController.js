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
  const alunos = getUsersByRole('aluno').map((a) => ({
    id: a.id,
    name: a.name,
    email: a.email,
    role: a.role,
    createdAt: a.createdAt,
  }));

  res.json({
    success: true,
    data: { alunos },
  });
};

const getById = async (req, res) => {
  const { id } = req.params;
  const aluno = findUserById(id);

  if (!aluno || aluno.role !== 'aluno') {
    return res.status(404).json({
      success: false,
      error: { message: 'Aluno não encontrado' },
    });
  }

  res.json({
    success: true,
    data: {
      aluno: {
        id: aluno.id,
        name: aluno.name,
        email: aluno.email,
        role: aluno.role,
        createdAt: aluno.createdAt,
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

    const aluno = addUser({
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
      role: 'aluno',
      createdAt: new Date(),
    });

    const token = generateToken(aluno);

    res.status(201).json({
      success: true,
      data: {
        aluno: {
          id: aluno.id,
          name: aluno.name,
          email: aluno.email,
          role: aluno.role,
        },
        token,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao criar aluno' },
    });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    const aluno = findUserById(id);
    if (!aluno || aluno.role !== 'aluno') {
      return res.status(404).json({
        success: false,
        error: { message: 'Aluno não encontrado' },
      });
    }

    if (email && email !== aluno.email && findUserByEmail(email)) {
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
        aluno: {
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
      error: { message: 'Erro ao atualizar aluno' },
    });
  }
};

const remove = async (req, res) => {
  const { id } = req.params;

  const aluno = findUserById(id);
  if (!aluno || aluno.role !== 'aluno') {
    return res.status(404).json({
      success: false,
      error: { message: 'Aluno não encontrado' },
    });
  }

  deleteUser(id);

  res.json({
    success: true,
    data: { message: 'Aluno removido com sucesso' },
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
