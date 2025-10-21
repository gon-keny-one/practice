// シンプルToDo（localStorage中心の最小実装）
const STORAGE_KEY = 'simple-todo-v1';
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const btnClearCompleted = document.getElementById('clear-completed');
const btnClearAll = document.getElementById('clear-all');

let todos = loadTodos();

function saveTodos(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(todos)); }
function loadTodos(){
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch(e){ return []; }
}

function render(){
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.dataset.id = todo.id;

    const left = document.createElement('div');
    left.className = 'todo-left';

    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = todo.done;
    chk.addEventListener('change', () => toggleDone(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text' + (todo.done ? ' done' : '');
    span.textContent = todo.text;

    left.appendChild(chk);
    left.appendChild(span);

    const del = document.createElement('button');
    del.textContent = '削除';
    del.style.background = '#ff6b6b';
    del.addEventListener('click', () => removeTodo(todo.id));

    li.appendChild(left);
    li.appendChild(del);
    list.appendChild(li);
  });
}

function addTodo(text){
  if(!text || !text.trim()) return;
  todos.unshift({ id: Date.now().toString(), text: text.trim(), done: false, created: Date.now() });
  saveTodos(); render();
}

function removeTodo(id){
  todos = todos.filter(t => t.id !== id);
  saveTodos(); render();
}

function toggleDone(id){
  todos = todos.map(t => t.id === id ? {...t, done: !t.done} : t);
  saveTodos(); render();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  addTodo(input.value);
  input.value = '';
  input.focus();
});

btnClearCompleted.addEventListener('click', ()=>{
  todos = todos.filter(t => !t.done);
  saveTodos(); render();
});

btnClearAll.addEventListener('click', ()=>{
  if(confirm('すべてのタスクを削除しますか？')){ todos = []; saveTodos(); render(); }
});

render();
