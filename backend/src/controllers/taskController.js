const Task = require('../models/Task');
const { validationResult } = require('express-validator');

exports.list = async (req, res, next) => {
  try {
    const { search, status, priority, category, sort = 'createdAt', order = 'desc' } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }];
    const allowedSort = ['createdAt','dueDate','priority','title','updatedAt'];
    const sortField = allowedSort.includes(sort) ? sort : 'createdAt';
    const tasks = await Task.find(filter).sort({ [sortField]: order === 'asc' ? 1 : -1 });
    res.json({ tasks });
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const task = await Task.create({ ...req.body, user: req.user._id });
    res.status(201).json({ task });
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const allowed = ['title','description','priority','status','category','dueDate','steps'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ task });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ message: 'Task deleted successfully.' });
  } catch (e) { next(e); }
};
exports.stats = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).select('status priority dueDate');
    const today = new Date(); today.setHours(0,0,0,0);
    const stats = { total: tasks.length, completed: 0, inProgress: 0, todo: 0, overdue: 0, highPriority: 0 };
    tasks.forEach(t => {
      if (t.status === 'Completed') stats.completed++;
      else if (t.status === 'In Progress') stats.inProgress++;
      else stats.todo++;
      if (t.priority === 'High' && t.status !== 'Completed') stats.highPriority++;
      if (t.dueDate && new Date(t.dueDate) < today && t.status !== 'Completed') stats.overdue++;
    });
    stats.completionRate = stats.total ? Math.round(stats.completed / stats.total * 100) : 0;
    res.json({ stats });
  } catch (e) { next(e); }
};
