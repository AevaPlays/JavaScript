document.addEventListener('DOMContentLoaded', () => {
  const outside = document.createElement('div');
  outside.className = 'zone outside';

  const inside = document.createElement('div');
  inside.className = 'zone inside';

  document.body.appendChild(outside);
  document.body.appendChild(inside);

  let pointerX = 0;
  let pointerY = 0;
  let currentChar = null; // This will now always refer to the *last spawned* character
  const offset = 15; // Half of the character's width/height (30px / 2) for centering

  function isInsideJail(x) {
    return x >= window.innerWidth / 2;
  }

  document.addEventListener('mousemove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;

    // Only proceed if there's a character currently active (last spawned)
    if (currentChar) {
      const isCurrentlyInsideJail = isInsideJail(pointerX);
      const isFollowing = currentChar.classList.contains('follow');
      const isTrapped = currentChar.classList.contains('trapped');

      if (isFollowing) { // Only update position if the character is actively following
        if (isCurrentlyInsideJail) {
          // Pointer is inside the jail zone, character continues to follow
          currentChar.style.left = (pointerX - offset) + 'px';
          currentChar.style.top = (pointerY - offset) + 'px';

          // If not already trapped, trap it
          if (!isTrapped) {
            currentChar.classList.add('trapped');
            currentChar.style.backgroundColor = 'var(--orange)';
          }
        } else {
          // Pointer is outside the jail zone
          if (isTrapped) {
            // Character was trapped, and the pointer has now left the jail.
            // It must detach permanently and stay fixed at the jail's left edge.
            currentChar.classList.remove('follow'); // Remove the 'follow' class
            // Clamp its horizontal position to the jail's left boundary.
            currentChar.style.left = (window.innerWidth / 2 - offset) + 'px';
            // The character remains orange and retains the 'trapped' class.
            // currentChar remains the element, it's just no longer following.
          } else {
            // Character was NOT trapped, and the pointer is outside the jail.
            // It continues to follow normally in the free zone.
            currentChar.style.left = (pointerX - offset) + 'px';
            currentChar.style.top = (pointerY - offset) + 'px';
            currentChar.style.backgroundColor = 'white'; // Ensure background is white
            currentChar.classList.remove('trapped'); // Ensure it's not trapped
          }
        }
      }
      // If the character is not following (i.e., it's detached), it should not move.
      // This is implicitly handled by the 'if (isFollowing)' check.
    }
  });

  document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key === 'Escape') {
      // Remove all characters from the DOM
      document.querySelectorAll('.character').forEach(c => c.remove());
      currentChar = null; // No character is currently active
      return;
    }

    if (/^[a-z]$/.test(key)) {
      // If there's an existing active character, detach it before creating a new one.
      if (currentChar) {
        currentChar.classList.remove('follow'); // Old character loses its 'follow' class
        // Its position remains fixed at its last location (either where it was in free world,
        // or clamped at the jail edge if it was trapped and left).
      }

      // Create a new character
      const charDiv = document.createElement('div');
      charDiv.className = 'character follow'; // New character starts following
      charDiv.textContent = key;
      charDiv.style.position = 'absolute';
      charDiv.style.left = (pointerX - offset) + 'px';
      charDiv.style.top = (pointerY - offset) + 'px';
      charDiv.style.backgroundColor = 'white'; // Default background for new characters

      document.body.appendChild(charDiv);
      currentChar = charDiv; // Set the new character as the active one

      // If the new character is spawned inside the jail zone, immediately trap it.
      if (isInsideJail(pointerX)) {
        currentChar.classList.add('trapped');
        currentChar.style.backgroundColor = 'var(--orange)';
      }
    }
  });
});
