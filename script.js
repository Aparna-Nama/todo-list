const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list  = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-done');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');

function save() { localStorage.setItem('todos', JSON.stringify(todos)); }

function render() {
  list.innerHTML = '';
  todos.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (t.done ? ' completed' : '');
    li.innerHTML = `
      <input type="checkbox" ${t.done ? 'checked' : ''} data-idx="${i}" class="toggle">
      <span class="text">${t.text}</span>
      <span class="spacer"></span>
      <button class="action" data-idx="${i}" data-act="edit">Edit</button>
      <button class="action danger" data-idx="${i}" data-act="del">Delete</button>
    `;
    list.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = '';
  save(); render();
});

list.addEventListener('click', e => {
  const idx = e.target.dataset.idx;
  if (e.target.classList.contains('toggle')) {
    todos[idx].done = e.target.checked;
    save(); render();
  }
  if (e.target.dataset.act === 'del') {
    todos.splice(idx, 1);
    save(); render();
  }
  if (e.target.dataset.act === 'edit') {
    const next = prompt('Edit task:', todos[idx].text);
    if (next !== null) {
      todos[idx].text = next.trim() || todos[idx].text;
      save(); render();
    }
  }
});

clearBtn.addEventListener('click', () => {
  todos = todos.filter(t => !t.done);
  save(); render();
});

render();
