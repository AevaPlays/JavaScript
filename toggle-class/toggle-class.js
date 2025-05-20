const content = document.createElement('div');
content.id = 'content';

const paragraph = document.createElement('p');
paragraph.textContent = 'code';
content.appendChild(paragraph);

const controls = document.createElement('div');
controls.className = 'controls';

// Define the buttons with their style logic
const buttons = [
    { id: 'bold', label: 'B', className: 'bold' },
    { id: 'italic', label: 'I', className: 'italic' },
    { id: 'underline', label: 'U', className: 'underline' },
    { id: 'highlight', label: 'Highlight', className: 'highlight', target: 'div' }
];

buttons.forEach(({ id, label, className, target }) => {
    const button = document.createElement('button');
    button.id = id;
    button.textContent = label;

    button.addEventListener('click', () => {
        const el = target === 'div' ? content : paragraph;
        el.classList.toggle(className);
    });

    controls.appendChild(button);
});

// Append content and controls to the body
document.body.appendChild(content);
document.body.appendChild(controls);
