'use strict';
const themeButton = document.getElementById('theme');
themeButton.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeButton.setAttribute('aria-pressed', String(isDark));
});
function countWords() {
  const words = document.getElementById('words').value.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) || [];
  const counts = new Map();
  words.forEach(word => counts.set(word, (counts.get(word) || 0) + 1));
  document.getElementById('result').textContent = [...counts.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([word, count]) => `${word}: ${count}`).join('\n') || 'No English words found.';
}
document.getElementById('count').addEventListener('click', countWords);
countWords();
