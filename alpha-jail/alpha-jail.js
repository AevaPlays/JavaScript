document.addEventListener('DOMContentLoaded', () => {
  const outside = document.createElement('div');
  outside.className = 'zone outside';

  const inside = document.createElement('div');
  inside.className = 'zone inside';

  document.body.appendChild(outside);
  document.body.appendChild(inside);

  let pointerX = 0;
  let pointerY = 0;
  let currentChar = null;
  const offset = 15; // Half of character size 30x30

  function isInsideJail(x) {
    return x >= window.innerWidth / 2;
  }

  document.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;

    if (currentChar && currentChar.classList.contains('follow')) {
      // Move character centered on pointer
      currentChar.style.left = (pointerX - offset) + 'px';
      currentChar.style.top = (pointerY - offset) + 'px';

      // Toggle trapped class based on pointer position
      if (isInsideJail(pointerX)) {
        currentChar.classList.add('trapped');
        currentChar.style.backgroundColor = 'var(--orange)';
      } else {
        // If outside jail, and character is following, remove trapped
        currentChar.classList.remove('trapped');
        currentChar.style.backgroundColor = 'white';
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key === 'Escape') {
      document.querySelectorAll('.character').forEach(c => c.remove());
      currentChar = null;
      return;
    }

    if (/^[a-z]$/.test(key)) {
      // Detach old character from follow
      if (currentChar) {
        currentChar.classList.remove('follow');
        currentChar = null;
      }

      const charDiv = document.createElement('div');
      charDiv.className = 'character follow';
      charDiv.textContent = key;
      charDiv.style.position = 'absolute';
      charDiv.style.left = (pointerX - offset) + 'px';
      charDiv.style.top = (pointerY - offset) + 'px';
      charDiv.style.backgroundColor = 'white';

      document.body.appendChild(charDiv);
      currentChar = charDiv;

      // Immediately apply trapped if starting inside jail
      if (isInsideJail(pointerX)) {
        currentChar.classList.add('trapped');
        currentChar.style.backgroundColor = 'var(--orange)';
      }
    }
  });
});
