const form = document.getElementById('item-form');
const input = document.getElementById('item-input');
const list = document.getElementById('item-list');

const STORAGE_KEY = 'todo-items-v1';

let items = [];

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    return [];
  }
}

function createListItem(text, id){
  const li = document.createElement('li');
  li.className = 'list__item';
  li.dataset.id = id;

  const span = document.createElement('span');
  span.className = 'list__text';
  span.textContent = text;

  const del = document.createElement('button');
  del.className = 'btn--delete';
  del.type = 'button';
  del.setAttribute('aria-label', `Delete ${text}`);
  del.textContent = 'Done';

  li.appendChild(span);
  li.appendChild(del);
  return li;
}

function render(){
  if(!list) return;
  list.innerHTML = '';
  if(items.length === 0){
    const hint = document.createElement('li');
    hint.className = 'list__item';
    hint.style.opacity = '.7';
    hint.textContent = 'No Goals yet — add one above.';
    list.appendChild(hint);
    return;
  }
  for(const item of items){
    const li = createListItem(item.text, item.id);
    list.appendChild(li);
  }
}

function addItem(text){
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  items.push({id, text});
  saveItems();
  render();
}

function removeItem(id){
  items = items.filter(it => it.id !== id);
  saveItems();
  render();
}

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const value = input.value.trim();
  if(!value) return;
  addItem(value);
  input.value = '';
  input.focus();
});

list.addEventListener('click', (e)=>{
  const btn = e.target.closest('.btn--delete');
  if(!btn) return;
  const li = btn.closest('li');
  if(!li) return;
  const id = li.dataset.id;
  if(!id) return;
  removeItem(id);
});

document.addEventListener('DOMContentLoaded', ()=>{
  const loaded = loadItems();
  if (loaded.length) {
    items = loaded;
  }
  render();
});
