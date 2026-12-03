const KEY = 'todos';
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const count = document.getElementById('todo-count');

let todos = [];
try {
  todos = JSON.parse(localStorage.getItem(KEY)) || [];
} catch (e) {
  todos = [];
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(todos)); } catch (e) { /* 저장 불가 시 무시 */ }
}

function render() {
  list.innerHTML = '';
  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    if (todo.done) li.classList.add('done');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = todo.done;
    check.addEventListener('change', () => {
      todos[i].done = check.checked;
      save();
      render();
    });

    const text = document.createElement('span');
    text.textContent = todo.text;

    const del = document.createElement('button');
    del.textContent = '삭제';
    del.className = 'ghost';
    del.addEventListener('click', () => {
      todos.splice(i, 1);
      save();
      render();
    });

    li.append(check, text, del);
    list.appendChild(li);
  });
  const left = todos.filter((t) => !t.done).length;
  count.textContent = `전체 ${todos.length}개 · 남은 일 ${left}개`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = '';
  save();
  render();
});

render();
