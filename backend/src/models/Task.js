const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 2000, default: '' },
  priority: { type: String, enum: ['Low','Medium','High'], default: 'Medium' },
  status: { type: String, enum: ['Todo','In Progress','Completed'], default: 'Todo' },
  category: { type: String, trim: true, maxlength: 40, default: 'Personal' },
  dueDate: { type: Date, default: null },
  steps: [{ type: String, trim: true, maxlength: 250 }]
}, { timestamps: true });
taskSchema.index({ user: 1, dueDate: 1 });
module.exports = mongoose.model('Task', taskSchema);
