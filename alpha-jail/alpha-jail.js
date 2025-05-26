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
  const offset = 15; // half the size of character div (assuming 30x30)

  // Helper to check if pointer is inside jail (right half of screen)
  function isInsideJail(x) {
    return x >= window.innerWidth / 2;
  }

  document.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;

    if (currentChar) {
      const insideJail = isInsideJail(pointerX);
      const isFollowing = currentChar.classList.contains('follow');
      const isTrapped = currentChar.classList.contains('trapped');

      if (isFollowing) {
        if (insideJail) {
          // Follow pointer inside jail
          currentChar.style.left = (pointerX - offset) + 'px';
          currentChar.style.top = (pointerY - offset) + 'px';

          if (!isTrapped) {
            currentChar.classList.add('trapped');
            currentChar.style.backgroundColor = 'var(--orange)';
          }
        } else {
          // Pointer left jail, detach character
          if (isTrapped) {
            currentChar.classList.remove('follow');
            // Clamp character to jail edge so it can't leave jail visually
            currentChar.style.left = (window.innerWidth / 2 - offset) + 'px';
            // Keep top as is
            currentChar.style.backgroundColor = 'var(--orange)';
          } else {
            // Not trapped yet, follow pointer normally outside jail
            currentChar.style.left = (pointerX - offset) + 'px';
            currentChar.style.top = (pointerY - offset) + 'px';
            currentChar.style.backgroundColor = 'white';
            currentChar.classList.remove('trapped');
          }
        }
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key === 'Escape') {
      // Remove all characters
      document.querySelectorAll('.character').forEach(el => el.remove());
      currentChar = null;
      return;
    }

    if (/^[a-z]$/.test(key)) {
      // Detach previous character if any
      if (currentChar) {
        currentChar.classList.remove('follow');
        // Position remains fixed
      }

      // Create new character div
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
