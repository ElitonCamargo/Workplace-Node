import UserModel from '../models/UserModel.js';

class UserController {
  async index(req, res) {
    try {
      const users = await UserModel.findAll();
      res.json(users);
    } catch (err) {
      res.status(500).json({ message: 'Erro ao buscar usuários', error: err.message });
    }
  }

  async store(req, res) {
    try {
      const { name, email, whatsapp } = req.body;
      const [id] = await UserModel.create({ name, email, whatsapp });
      res.status(201).json({ id, name, email, whatsapp });
    } catch (err) {
      res.status(500).json({ message: 'Erro ao criar usuário', error: err.message });
    }
  }
}

export default new UserController();
