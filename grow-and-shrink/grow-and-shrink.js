// Create containers
const letterContainer = document.createElement('div');
letterContainer.className = 'letter-container';

const buttonContainer = document.createElement('div');
buttonContainer.className = 'button-container';

document.body.appendChild(letterContainer);
document.body.appendChild(buttonContainer);

// Create letters A-Z
const letters = [];
for (let i = 0; i < 26; i++) {
  const char = String.fromCharCode(65 + i);
  const div = document.createElement('div');
  div.className = 'letter';
  div.id = char.toLowerCase();
  div.textContent = char;
  div.style.fontSize = '14px';
  letters.push(div);
  letterContainer.appendChild(div);
}

// Select default letter A
let selectedIndex = 0;
letters[selectedIndex].classList.add('selected');

// Create buttons
const buttons = [
  { id: 'prev', text: '<' },
  { id: 'next', text: '>' },
  { id: 'decrease', text: '-' },
  { id: 'increase', text: '+' }
];

buttons.forEach(({ id, text }) => {
  const btn = document.createElement('button');
  btn.id = id;
  btn.textContent = text;
  buttonContainer.appendChild(btn);
});

// Helper functions
function updateSelection(newIndex) {
  letters[selectedIndex].classList.remove('selected');
  selectedIndex = newIndex;
  letters[selectedIndex].classList.add('selected');
}

function changeFontSize(delta) {
  const selected = letters[selectedIndex];
  let currentSize = parseInt(selected.style.fontSize);
  let newSize = currentSize + delta;
  if (newSize >= 10 && newSize <= 26) {
    selected.style.fontSize = `${newSize}px`;
  }
}

// Event listeners
document.getElementById('prev').addEventListener('click', () => {
  updateSelection((selectedIndex - 1 + 26) % 26);
});

document.getElementById('next').addEventListener('click', () => {
  updateSelection((selectedIndex + 1) % 26);
});

document.getElementById('decrease').addEventListener('click', () => {
  changeFontSize(-2);
});

document.getElementById('increase').addEventListener('click', () => {
  changeFontSize(2);
});

letters.forEach((div, idx) => {
  div.addEventListener('click', () => updateSelection(idx));
});
