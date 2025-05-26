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
  const offset = 15;

  function isInsideJail(x) {
    return x >= window.innerWidth / 2;
  }

  document.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;

    if (currentChar && currentChar.classList.contains('follow')) {
      const isCurrentlyInsideJail = isInsideJail(pointerX);
      const wasTrapped = currentChar.classList.contains('trapped');

      if (isCurrentlyInsideJail) {
        currentChar.style.left = (pointerX - offset) + 'px';
        currentChar.style.top = (pointerY - offset) + 'px';

        if (!wasTrapped) {
          currentChar.classList.add('trapped');
          currentChar.style.backgroundColor = 'var(--orange)';
        }
      } else {
        if (wasTrapped) {
          currentChar.classList.remove('follow');
          currentChar.style.left = (window.innerWidth / 2 - offset) + 'px';
          currentChar = null;
        } else {
          currentChar.style.left = (pointerX - offset) + 'px';
          currentChar.style.top = (pointerY - offset) + 'px';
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

      if (isInsideJail(pointerX)) {
        currentChar.classList.add('trapped');
        currentChar.style.backgroundColor = 'var(--orange)';
      }
    }
  });
});
