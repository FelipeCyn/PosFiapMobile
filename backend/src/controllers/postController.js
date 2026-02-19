const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../../data/posts.json');

const loadPosts = () => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.log('Erro ao carregar posts:', error.message);
  }
  return [];
};

const savePosts = (posts) => {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
  } catch (error) {
    console.log('Erro ao salvar posts:', error.message);
  }
};

let posts = loadPosts();

const getAll = async (req, res) => {
  const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({
    success: true,
    data: { posts: sortedPosts },
  });
};

const getById = async (req, res) => {
  const { id } = req.params;
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({
      success: false,
      error: { message: 'Post não encontrado' },
    });
  }

  res.json({
    success: true,
    data: { post },
  });
};

const create = async (req, res) => {
  const { title, author, description } = req.body;
  const creatorId = req.user.id;

  if (!title || !author || !description) {
    return res.status(400).json({
      success: false,
      error: { message: 'Título, autor e descrição são obrigatórios' },
    });
  }

  const post = {
    id: uuidv4(),
    title,
    author,
    description,
    creatorId,
    createdAt: new Date(),
  };

  posts.push(post);
  savePosts(posts);

  res.status(201).json({
    success: true,
    data: { post },
  });
};

const update = async (req, res) => {
  const { id } = req.params;
  const { title, author, description } = req.body;

  const postIndex = posts.findIndex((p) => p.id === id);

  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      error: { message: 'Post não encontrado' },
    });
  }

  posts[postIndex] = {
    ...posts[postIndex],
    ...(title && { title }),
    ...(author && { author }),
    ...(description && { description }),
    updatedAt: new Date(),
  };

  savePosts(posts);

  res.json({
    success: true,
    data: { post: posts[postIndex] },
  });
};

const remove = async (req, res) => {
  const { id } = req.params;
  const postIndex = posts.findIndex((p) => p.id === id);

  if (postIndex === -1) {
    return res.status(404).json({
      success: false,
      error: { message: 'Post não encontrado' },
    });
  }

  posts.splice(postIndex, 1);
  savePosts(posts);

  res.json({
    success: true,
    data: { message: 'Post removido com sucesso' },
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
