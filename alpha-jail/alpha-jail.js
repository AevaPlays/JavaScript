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
  const offset = 15; // half character size

  function isInsideJail(x) {
    return x >= window.innerWidth / 2;
  }

  document.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;

    if (currentChar && currentChar.classList.contains('follow')) {
      // Update position
      currentChar.style.left = (pointerX - offset) + 'px';
      currentChar.style.top = (pointerY - offset) + 'px';

      if (isInsideJail(pointerX)) {
        // Pointer inside jail — trap character
        currentChar.classList.add('trapped');
        currentChar.style.backgroundColor = 'var(--orange)';
      } else {
        // Pointer outside jail
        if (currentChar.classList.contains('trapped')) {
          // If trapped, release from follow immediately when pointer leaves jail
          currentChar.classList.remove('follow');
          currentChar.style.backgroundColor = 'var(--orange)';
          currentChar = null;
        } else {
          // Not trapped and outside jail, normal white background
          currentChar.style.backgroundColor = 'white';
          currentChar.classList.remove('trapped');
        }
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
      // Detach old character
      if (currentChar) {
        currentChar.classList.remove('follow');
        currentChar = null;
      }

      // Create new character
      const charDiv = document.createElement('div');
      charDiv.className = 'character follow';
      charDiv.textContent = key;
      charDiv.style.position = 'absolute';
      charDiv.style.left = (pointerX - offset) + 'px';
      charDiv.style.top = (pointerY - offset) + 'px';
      charDiv.style.backgroundColor = 'white';

      document.body.appendChild(charDiv);
      currentChar = charDiv;

      // If inside jail on spawn, trap immediately
      if (isInsideJail(pointerX)) {
        currentChar.classList.add('trapped');
        currentChar.style.backgroundColor = 'var(--orange)';
      }
    }
  });
});
