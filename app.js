const $ = id => document.getElementById(id);
let config, categories = [], editing = null;
const table = 'extended_73476_tasks';
function message(text, error = false) { $('message').textContent = text; $('message').className = error ? 'error' : ''; }
async function api(path, method = 'GET', body) {
  const headers = { apikey: config.supabaseKey, 'Content-Type': 'application/json' };
  if (config.supabaseKey.startsWith('eyJ')) headers.Authorization = `Bearer ${config.supabaseKey}`;
  if (method !== 'GET') headers.Prefer = 'return=representation';
  const response = await fetch(`${config.supabaseUrl.replace(/\/$/, '')}/rest/v1/${path}`, {method, headers, ...(body === undefined ? {} : {body: JSON.stringify(body)})});
  const text = await response.text();
  if (!response.ok) throw new Error(`${response.status}: ${text}`);
  return text ? JSON.parse(text) : null;
}
function option(value, label) { return new Option(label, value); }
async function loadCategories() {
  categories = await api('categories?select=*&order=name.asc');
  $('category-list').textContent = categories.map(c => c.name).join(' · ') || 'No categories yet';
  for (const id of ['category', 'filter-category']) {
    const select = $(id), previous = select.value;
    select.replaceChildren(option('', id === 'category' ? 'Select category' : 'All categories'), ...categories.map(c => option(c.id, c.name)));
    if ([...select.options].some(o => o.value === previous)) select.value = previous;
  }
}
function taskQuery() {
  const params = new URLSearchParams({select:'*,categories(name)',order:'id.desc'});
  if ($('filter-category').value) params.set('category_id', `eq.${$('filter-category').value}`);
  if ($('filter-status').value) params.set('completed', `eq.${$('filter-status').value}`);
  return `${table}?${params}`;
}
function button(label, fn, cls = '') { const b = document.createElement('button'); b.textContent = label; b.className = cls; b.addEventListener('click', () => run(fn)); return b; }
async function loadTasks() {
  const tasks = await api(taskQuery());
  $('tasks').replaceChildren();
  if (!tasks.length) $('tasks').textContent = 'No matching tasks.';
  for (const task of tasks) {
    const article = document.createElement('article');
    const title = document.createElement('h3'); title.textContent = task.title;
    const description = document.createElement('p'); description.textContent = task.description || '';
    const meta = document.createElement('p'); meta.className = 'meta'; meta.textContent = `${task.categories?.name ?? 'Unknown category'} · ${task.completed ? 'Completed' : 'Incomplete'}`;
    article.append(title, description, meta,
      button('Edit', () => edit(task), 'secondary'),
      button(task.completed ? 'Mark incomplete' : 'Mark completed', async () => { await api(`${table}?id=eq.${task.id}`, 'PATCH', {completed: !task.completed}); await loadTasks(); message('Task updated.'); }),
      button('Delete', async () => { if (!confirm('Delete this task?')) return; await api(`${table}?id=eq.${task.id}`, 'DELETE'); if (editing === task.id) reset(); await loadTasks(); message('Task deleted.'); }, 'delete'));
    $('tasks').append(article);
  }
}
function edit(task) { editing = task.id; $('form-title').textContent = 'Edit task'; $('title').value = task.title; $('description').value = task.description || ''; $('category').value = task.category_id; $('completed').checked = task.completed; $('cancel').hidden = false; $('title').focus(); }
function reset() { editing = null; $('task-form').reset(); $('form-title').textContent = 'Add task'; $('cancel').hidden = true; }
async function run(fn) { try { await fn(); } catch (e) { message(e.message, true); } }
$('category-form').addEventListener('submit', e => { e.preventDefault(); run(async () => { const name = $('category-name').value.trim(); if (!name) throw new Error('Category name is required.'); await api('categories','POST',{name}); e.target.reset(); await loadCategories(); await loadTasks(); message('Category created.'); }); });
$('task-form').addEventListener('submit', e => { e.preventDefault(); run(async () => { const title = $('title').value.trim(); const category_id = Number($('category').value); if (!title || !category_id) throw new Error('Title and category are required.'); const body = {title,description:$('description').value.trim(),category_id,completed:$('completed').checked}; await api(editing === null ? table : `${table}?id=eq.${editing}`,editing === null ? 'POST' : 'PATCH',body); reset(); await loadTasks(); message('Task saved.'); }); });
$('cancel').addEventListener('click', reset);
for (const id of ['filter-category','filter-status']) $(id).addEventListener('change', () => run(loadTasks));
$('refresh').addEventListener('click', () => run(async () => { await loadCategories(); await loadTasks(); message('Refreshed.'); }));
run(async () => { const response = await fetch('./config.json', {cache:'no-store'}); if (!response.ok) throw new Error('Cannot load config.json'); config = await response.json(); if (!config.supabaseKey || config.supabaseKey.includes('PASTE_') || config.supabaseKey.startsWith('sb_secret_')) throw new Error('Set the public publishable key in config.json. Never use a secret key.'); await loadCategories(); await loadTasks(); message('Connected to Supabase.'); });
