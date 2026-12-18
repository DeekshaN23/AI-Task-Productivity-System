// Deterministic mock AI: no external provider or API key is required.
function clean(text) { return String(text || '').trim().replace(/[<>]/g, '').slice(0, 160); }
exports.generateDescription = (title, category = 'General') => {
  const subject = clean(title);
  if (!subject) throw new Error('Enter a task title first.');
  return `${subject}: Define the expected outcome, gather the resources needed, complete the work in focused stages, and review the result before marking it complete. Category: ${clean(category) || 'General'}.`;
};
exports.breakdown = (title) => {
  const subject = clean(title);
  if (!subject) throw new Error('Enter a task title first.');
  return [
    `Clarify the goal and expected result for: ${subject}`,
    'List the information, tools, and resources required.',
    'Split the work into small steps and estimate the time for each.',
    'Complete the highest-priority step first.',
    'Review the result, fix gaps, and record what is complete.'
  ];
};
