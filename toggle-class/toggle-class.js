// Select the main container
const app = document.getElementById('app');

// Create the div container and paragraph
const container = document.createElement('div');
const paragraph = document.createElement('p');
paragraph.textContent = 'code';
container.appendChild(paragraph);

// Create buttons with functionality
const buttons = [
    { label: 'B', id: 'bold', className: 'bold' },
    { label: 'I', id: 'italic', className: 'italic' },
    { label: 'U', id: 'underline', className: 'underline' },
    { label: 'Highlight', id: 'highlight', toggleTarget: container, className: 'highlight' }
];

buttons.forEach(({ label, id, className, toggleTarget }) => {
    const button = document.createElement('button');
    button.id = id;
    button.textContent = label;
    button.addEventListener('click', () => {
        const target = toggleTarget || paragraph;
        target.classList.toggle(className);
    });
    app.appendChild(button);
});

// Append everything to the app
app.appendChild(container);
