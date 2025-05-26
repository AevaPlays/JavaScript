document.addEventListener('DOMContentLoaded', () => {
  // Create zones
  const outside = document.createElement('div');
  outside.className = 'zone outside';
  
  const inside = document.createElement('div');
  inside.className = 'zone inside';
  
  document.body.appendChild(outside);
  document.body.appendChild(inside);

  let pointerX = 0;
  let pointerY = 0;
  let currentChar = null;
  let inJail = false;

  // Track pointer
  document.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;

    if (currentChar && currentChar.classList.contains('follow')) {
      currentChar.style.left = pointerX + 'px';
      currentChar.style.top = pointerY + 'px';
    }
  });

  // Detect pointer entering jail
  inside.addEventListener('mouseenter', () => {
    inJail = true;
    if (currentChar && currentChar.classList.contains('follow')) {
      currentChar.classList.add('trapped');
      currentChar.style.backgroundColor = 'var(--orange)';
    }
  });

  // Detect pointer leaving jail
  inside.addEventListener('mouseleave', () => {
    if (currentChar && currentChar.classList.contains('follow')) {
      currentChar.classList.remove('follow');
      currentChar.classList.add('trapped');
      currentChar.style.backgroundColor = 'var(--orange)';
    }
    inJail = false;
    currentChar = null;
  });

  // Handle key press
  document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key === 'Escape') {
      document.querySelectorAll('.character').forEach(c => c.remove());
      currentChar = null;
      return;
    }

    if (/^[a-z]$/.test(key)) {
      // Detach current
      if (currentChar) {
        currentChar.classList.remove('follow');
        currentChar = null;
      }

      // Create new character
      const charDiv = document.createElement('div');
      charDiv.className = 'character follow';
      charDiv.textContent = key;
      charDiv.style.backgroundColor = 'white';
      charDiv.style.position = 'absolute';
      charDiv.style.left = pointerX + 'px';
      charDiv.style.top = pointerY + 'px';

      document.body.appendChild(charDiv);
      currentChar = charDiv;

      // If pointer is already in jail, trap it immediately
      if (inJail) {
        charDiv.classList.add('trapped');
        charDiv.style.backgroundColor = 'var(--orange)';
      }
    }
  });
});
