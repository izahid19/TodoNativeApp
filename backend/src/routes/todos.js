const express = require('express');
const Todo = require('../models/Todo');
const auth = require('../middleware/auth');
const router = express.Router();

// Create Todo
router.post('/', auth, async (req, res) => {
  const todo = new Todo({
    ...req.body,
    user: req.user._id
  });

  try {
    await todo.save();
    res.status(201).send(todo);
  } catch (e) {
    res.status(400).send(e);
  }
});

// Get Todos
router.get('/', auth, async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.send(todos);
  } catch (e) {
    res.status(500).send();
  }
});

// Update Todo (Mark as completed)
router.patch('/:id', auth, async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = ['title', 'description', 'isCompleted'];
  const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).send();
    }

    updates.forEach((update) => todo[update] = req.body[update]);
    await todo.save();
    res.send(todo);
  } catch (e) {
    res.status(400).send(e);
  }
});

// Delete Todo
router.delete('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).send();
    }

    res.send(todo);
  } catch (e) {
    res.status(500).send();
  }
});

module.exports = router;
