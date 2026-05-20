const LABS = [{ id: 'l1', name: 'Bug', color: '#ef4444' }, { id: 'l2', name: 'Feature', color: '#3b82f6' }, { id: 'l3', name: 'Urgent', color: '#f97316' }, { id: 'l4', name: 'Design', color: '#a855f7' }, { id: 'l5', name: 'Research', color: '#14b8a6' }];
const PROJS = [{ id: 'p1', name: 'Portfolio Website', color: '#4a8fd4', icon: '🌐' }, { id: 'p2', name: 'Task Manager App', color: '#7c3aed', icon: '✅' }, { id: 'p3', name: 'Internship Project', color: '#059669', icon: '💼' }];
const td = () => new Date().toISOString().split('T')[0];
const do2 = (n) => new Date(Date.now() + n * 86400000).toISOString().split('T')[0];
let tasks = JSON.parse(localStorage.getItem('tf2_tasks') || 'null');
if (!tasks) {
    tasks = [
        { id: 1, title: 'Review PR for login module', desc: 'Check JWT handling and error messages in PR #42', status: 'in-progress', priority: 'critical', due: td(), project: 'p2', labels: ['l3', 'l1'], pinned: false, est: 60, subtasks: [{ id: 's1', tx: 'Check JWT validation', done: true }, { id: 's2', tx: 'Test error edge cases', done: false }, { id: 's3', tx: 'Review comments', done: false }], comments: [{ id: 'c1', au: 'Aryan', tx: 'Will check this morning.', ti: '2h ago' }], cr: new Date().toISOString() },
        { id: 2, title: 'Fix broken responsive layout on mobile', desc: 'Navbar overlaps hero on screens < 480px. Visible on iPhone SE.', status: 'todo', priority: 'high', due: td(), project: 'p1', labels: ['l1', 'l4'], pinned: false, est: 90, subtasks: [{ id: 's1', tx: 'Identify breakpoint issue', done: false }, { id: 's2', tx: 'Fix navbar z-index', done: false }], comments: [], cr: new Date().toISOString() },
        { id: 3, title: 'Daily team standup — 10 AM', desc: 'Daily sync with engineering team.', status: 'completed', priority: 'medium', due: td(), project: 'p2', labels: [], pinned: false, est: 30, subtasks: [], comments: [], cr: new Date().toISOString(), co: new Date().toISOString() },
        { id: 4, title: 'Update README documentation', desc: 'Add setup instructions, API reference and deployment guide', status: 'in-progress', priority: 'medium', due: do2(1), project: 'p2', labels: ['l2'], pinned: true, est: 120, subtasks: [{ id: 's1', tx: 'Setup instructions', done: true }, { id: 's2', tx: 'API endpoints table', done: true }, { id: 's3', tx: 'Deployment section', done: false }, { id: 's4', tx: 'Screenshots', done: false }], comments: [], cr: new Date().toISOString() },
        { id: 5, title: 'Design dashboard wireframes in Figma', desc: 'Low-fidelity wireframes for analytics dashboard.', status: 'todo', priority: 'high', due: do2(2), project: 'p3', labels: ['l4', 'l2'], pinned: false, est: 180, subtasks: [], comments: [], cr: new Date().toISOString() },
        { id: 6, title: 'Implement drag-and-drop reordering', desc: 'Use react-beautiful-dnd for kanban board.', status: 'todo', priority: 'high', due: do2(3), project: 'p2', labels: ['l2'], pinned: false, est: 240, subtasks: [{ id: 's1', tx: 'Install library', done: false }, { id: 's2', tx: 'Implement DragDropContext', done: false }, { id: 's3', tx: 'Add reorder endpoint', done: false }], comments: [], cr: new Date().toISOString() },
        { id: 7, title: 'Submit internship progress report', desc: 'Weekly progress update to project guide.', status: 'todo', priority: 'critical', due: do2(-2), project: 'p3', labels: ['l3'], pinned: false, est: 60, subtasks: [], comments: [], cr: new Date().toISOString() },
        { id: 8, title: 'Fix API rate limiting bug in prod', desc: 'Users hitting 429 errors after 50 requests.', status: 'in-progress', priority: 'high', due: do2(-1), project: 'p2', labels: ['l1', 'l3'], pinned: false, est: 90, subtasks: [], comments: [{ id: 'c1', au: 'Aryan', tx: 'Investigating Redis config now.', ti: '30m ago' }], cr: new Date().toISOString() },
        { id: 9, title: 'Set up MongoDB Atlas cluster', desc: 'Create free tier M0, configure IP whitelist.', status: 'completed', priority: 'high', due: do2(-5), project: 'p2', labels: [], pinned: false, est: 45, subtasks: [], comments: [], cr: new Date().toISOString(), co: new Date().toISOString() },
        { id: 10, title: 'Create JWT authentication system', desc: 'Register, login, token refresh, and protected routes.', status: 'completed', priority: 'critical', due: do2(-10), project: 'p2', labels: ['l2'], pinned: false, est: 240, subtasks: [], comments: [], cr: new Date().toISOString(), co: new Date().toISOString() },
        { id: 11, title: 'Research MongoDB aggregation pipeline', desc: 'Study $group, $facet, $bucket for analytics', status: 'todo', priority: 'medium', due: do2(4), project: 'p2', labels: ['l5'], pinned: false, est: 90, subtasks: [], comments: [], cr: new Date().toISOString() },
        { id: 12, title: 'Deploy backend to Railway.app', desc: 'Configure env vars, MongoDB Atlas, CORS', status: 'todo', priority: 'high', due: do2(6), project: 'p2', labels: ['l3'], pinned: true, est: 120, subtasks: [{ id: 's1', tx: 'Create Railway project', done: false }, { id: 's2', tx: 'Set env vars', done: false }, { id: 's3', tx: 'Test production endpoints', done: false }], comments: [], cr: new Date().toISOString() },
        { id: 13, title: 'Implement notification system', desc: 'Real-time notifications using SSE.', status: 'review', priority: 'high', due: do2(4), project: 'p2', labels: ['l2'], pinned: false, est: 300, subtasks: [{ id: 's1', tx: 'Backend SSE endpoint', done: true }, { id: 's2', tx: 'Notification model', done: true }, { id: 's3', tx: 'Frontend bell', done: true }, { id: 's4', tx: 'Browser notifications', done: false }], comments: [], cr: new Date().toISOString() },
        { id: 14, title: 'Write unit tests for task controller', desc: 'Cover all CRUD with Jest + Supertest', status: 'todo', priority: 'medium', due: do2(5), project: 'p2', labels: ['l2'], pinned: false, est: 180, subtasks: [], comments: [], cr: new Date().toISOString() },
        { id: 15, title: 'Design ERD for database schema', desc: 'Entity-relationship diagram for all models', status: 'completed', priority: 'medium', due: do2(-8), project: 'p2', labels: ['l5'], pinned: false, est: 90, subtasks: [], comments: [], cr: new Date().toISOString(), co: new Date().toISOString() },
    ];
    save();
}
let cv = 'all', cl = 'list', cf = { pr: '', pj: '', so: '-cr' }, sel = new Set(), eid = null, atab = 'details', nid = Math.max(...tasks.map(t => t.id), 0) + 1;
function save() { localStorage.setItem('tf2_tasks', JSON.stringify(tasks)); }
const isOv = t => t.status !== 'completed' && t.status !== 'cancelled' && t.due && t.due < td();
const isTd = t => t.due === td();
const fmt = d => { if (!d) return ''; const dt = new Date(d), df = Math.ceil((dt - new Date()) / 86400000); if (df === 0) return 'Today'; if (df === 1) return 'Tomorrow'; if (df === -1) return 'Yesterday'; if (df < -1) return `${Math.abs(df)}d overdue`; return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); };
const gp = id => PROJS.find(p => p.id === id);
const gl = id => LABS.find(l => l.id === id);
const sp = t => t.subtasks.length ? Math.round(t.subtasks.filter(s => s.done).length / t.subtasks.length * 100) : 0;
const pbc = { critical: 'pc', high: 'ph2', medium: 'pm', low: 'pl2' };
const sbc = { todo: 'st', 'in-progress': 'sip', review: 'srw', completed: 'scp', cancelled: 'scn2' };
const pla = { critical: '🔴', high: '🟠', medium: '🟡', low: '🟢' };
const sla = { todo: 'To Do', 'in-progress': 'In Progress', review: 'Review', completed: 'Done', cancelled: 'Cancelled' };

function uct() {
    const c = { all: tasks.length, today: tasks.filter(isTd).length, active: tasks.filter(t => !['completed', 'cancelled'].includes(t.status)).length, completed: tasks.filter(t => t.status === 'completed').length, overdue: tasks.filter(isOv).length, pinned: tasks.filter(t => t.pinned).length };
    Object.entries(c).forEach(([k, v]) => { const e = document.getElementById(`nc-${k}`); if (e) e.textContent = v; });
    document.getElementById('sm-t').textContent = tasks.length;
    document.getElementById('sm-d').textContent = c.completed;
    document.getElementById('sm-o').textContent = c.overdue;
    document.getElementById('sm-td').textContent = c.today;
    const pnl = document.getElementById('pnl');
    pnl.innerHTML = PROJS.map(p => { const cnt = tasks.filter(t => t.project === p.id).length; return `<div class="ni ${cv === 'p_' + p.id ? 'act' : ''}" onclick="sv('p_${p.id}',this)" data-v="p_${p.id}"><span class="nic">${p.icon}</span>${p.name}<span class="nc">${cnt}</span></div>`; }).join('');
}

function gft() {
    const q = document.getElementById('srch').value.toLowerCase();
    let l = [...tasks];
    if (cv === 'today') l = l.filter(isTd);
    else if (cv === 'active') l = l.filter(t => !['completed', 'cancelled'].includes(t.status));
    else if (cv === 'completed') l = l.filter(t => t.status === 'completed');
    else if (cv === 'overdue') l = l.filter(isOv);
    else if (cv === 'pinned') l = l.filter(t => t.pinned);
    else if (cv.startsWith('p_')) l = l.filter(t => t.project === cv.slice(2));
    if (cf.pr) l = l.filter(t => t.priority === cf.pr);
    if (cf.pj && cv === 'all') l = l.filter(t => t.project === cf.pj);
    if (q) l = l.filter(t => t.title.toLowerCase().includes(q) || (t.desc || '').toLowerCase().includes(q));
    l.sort((a, b) => { if (cf.so === '-cr') return new Date(b.cr) - new Date(a.cr); if (cf.so === 'cr') return new Date(a.cr) - new Date(b.cr); if (cf.so === 'pr') { const o = { critical: 0, high: 1, medium: 2, low: 3 }; return o[a.priority] - o[b.priority]; } if (cf.so === 'du') return (a.due || '9999') > (b.due || '9999') ? 1 : -1; return 0; });
    return l;
}

function render() {
    uct();
    const list = gft(), ca = document.getElementById('ca');
    const total = tasks.length, done = tasks.filter(t => t.status === 'completed').length, pct = total ? Math.round(done / total * 100) : 0;
    const statsHtml = `<div class="sr">
    ${[[`📋`, tasks.length, 'Total Tasks', 'var(--ac)', 'var(--acl)', 'all'], [`🔵`, tasks.filter(t => t.status === 'in-progress').length, 'In Progress', '#4f46e5', '#eef2ff', 'active'], [`✅`, done, 'Completed', 'var(--ok)', 'var(--okl)', 'completed'], [`⚠️`, tasks.filter(isOv).length, 'Overdue', 'var(--er)', 'var(--erl)', 'overdue'], [`📅`, tasks.filter(isTd).length, 'Due Today', 'var(--wa)', 'var(--wal)', 'today']].map(s => `<div class="sc" onclick="sv('${s[5]}',null)"><div class="sci" style="background:${s[4]}">${s[0]}</div><div class="scn" style="color:${s[3]}">${s[1]}</div><div class="scl">${s[2]}</div></div>`).join('')}
  </div>`;
    const progHtml = `<div class="pc"><div class="ph"><span class="pl">Overall Progress</span><span class="pp">${pct}%</span></div><div class="pt2"><div class="pf" style="width:${pct}%"></div></div><div class="pg">${['todo', 'in-progress', 'review', 'completed', 'cancelled'].map(s => { const cnt = tasks.filter(t => t.status === s).length; const cols = { todo: '#9ca3af', 'in-progress': '#3b82f6', review: '#8b5cf6', completed: '#10b981', cancelled: '#6b7280' }; return `<div class="pgi"><div class="pgd" style="background:${cols[s]}"></div>${sla[s]}: ${cnt}</div>` }).join('')}</div></div>`;
    const fbHtml = `<div class="fb"><span style="font-size:.73rem;font-weight:600;color:var(--mu)">⚙️ Filter:</span>
    <select class="fs" onchange="cf.pr=this.value;render()"><option value="">All Priority</option><option value="critical" ${cf.pr === 'critical' ? 'selected' : ''}>🔴 Critical</option><option value="high" ${cf.pr === 'high' ? 'selected' : ''}>🟠 High</option><option value="medium" ${cf.pr === 'medium' ? 'selected' : ''}>🟡 Medium</option><option value="low" ${cf.pr === 'low' ? 'selected' : ''}>🟢 Low</option></select>
    ${cv === 'all' ? `<select class="fs" onchange="cf.pj=this.value;render()"><option value="">All Projects</option>${PROJS.map(p => `<option value="${p.id}" ${cf.pj === p.id ? 'selected' : ''}>${p.icon} ${p.name}</option>`).join('')}</select>` : ''}
    <select class="fs" onchange="cf.so=this.value;render()"><option value="-cr" ${cf.so === '-cr' ? 'selected' : ''}>Newest</option><option value="cr" ${cf.so === 'cr' ? 'selected' : ''}>Oldest</option><option value="pr" ${cf.so === 'pr' ? 'selected' : ''}>Priority</option><option value="du" ${cf.so === 'du' ? 'selected' : ''}>Due Date</option></select>
    ${cf.pr || cf.pj ? `<button class="cbtn" onclick="cf.pr='';cf.pj='';render()">✕ Clear</button>` : ''}
  </div>`;
    if (!list.length) { ca.innerHTML = (cv === 'all' ? statsHtml + progHtml : '') + fbHtml + `<div class="es"><div class="ei">📭</div><div class="et">No tasks found</div><div class="es2">Try adjusting filters or create a new task</div><button class="btn btp" onclick="openM()">＋ New Task</button></div>`; return; }
    const grp = { pinned: list.filter(t => t.pinned && t.status !== 'completed'), overdue: list.filter(t => isOv(t) && !t.pinned), active: list.filter(t => !t.pinned && !isOv(t) && !['completed', 'cancelled'].includes(t.status) && t.status !== 'review'), review: list.filter(t => t.status === 'review' && !t.pinned && !isOv(t)), completed: list.filter(t => t.status === 'completed'), cancelled: list.filter(t => t.status === 'cancelled') };
    const rg = (title, items, emoji) => { if (!items.length) return ''; return `<div class="tg"><div class="tgh"><span class="tge">${emoji}</span><span class="tgt">${title}</span><span class="tgc">${items.length}</span></div><div class="tl ${cl === 'grid' ? 'grid' : ''}">${items.map(rt).join('')}</div></div>`; };
    ca.innerHTML = (cv === 'all' ? statsHtml + progHtml : '') + fbHtml + rg('Pinned', grp.pinned, '📌') + rg('Overdue', grp.overdue, '⚠️') + rg('Active', grp.active, '🔵') + rg('In Review', grp.review, '🔍') + rg('Completed', grp.completed, '✅') + rg('Cancelled', grp.cancelled, '❌');
}

function rt(t) {
    const proj = gp(t.project), ov = isOv(t), pct = sp(t), isSel = sel.has(t.id);
    return `<div class="tc ${ov ? 'ov' : ''} ${t.pinned ? 'pn' : ''} ${isSel ? 'sel' : ''} ${t.status === 'completed' ? 'dn' : ''}" onclick="ovm(${t.id})" id="tc-${t.id}">
    ${t.pinned ? `<span class="pi">📌</span>` : ''}
    <div class="chk ${t.status === 'completed' ? 'chkd' : ''}" onclick="event.stopPropagation();tc(${t.id})">${t.status === 'completed' ? '✓' : ''}</div>
    <div class="tb2">
      <div class="ttl">${t.title}</div>
      ${t.desc ? `<div class="tde">${t.desc}</div>` : ''}
      <div class="tm">
        <span class="bdg ${pbc[t.priority]}">${pla[t.priority]} ${t.priority}</span>
        <span class="bdg ${sbc[t.status]}">${sla[t.status]}</span>
        ${t.due ? `<span class="td ${ov ? 'ov2' : ''}">${ov ? '⚠️' : ''} 📅 ${fmt(t.due)}</span>` : ''}
        ${proj ? `<span class="tpr" style="background:${proj.color}22;color:${proj.color}">${proj.icon} ${proj.name}</span>` : ''}
        ${t.labels.map(lid => { const l = gl(lid); return l ? `<span class="bdg" style="background:${l.color}18;color:${l.color};border:1px solid ${l.color}30">${l.name}</span>` : '' }).join('')}
        ${t.comments.length ? `<span style="font-size:.69rem;color:var(--mu)">💬 ${t.comments.length}</span>` : ''}
      </div>
      ${t.subtasks.length ? `<div class="sbr"><div class="sbt"><div class="sbf2" style="width:${pct}%"></div></div><span class="stx">${t.subtasks.filter(s => s.done).length}/${t.subtasks.length}</span></div>` : ''}
    </div>
    <div class="tas" onclick="event.stopPropagation()">
      <button class="tab2 tsi" onclick="tsel(${t.id})" title="Select">☑</button>
      <button class="tab2 tpi" onclick="tpin(${t.id})" title="Pin">📌</button>
      <button class="tab2 tdi" onclick="del(${t.id})" title="Delete">🗑</button>
    </div>
  </div>`;
}

function tc(id) { const t = tasks.find(t => t.id === id); if (!t) return; t.status = t.status === 'completed' ? 'todo' : 'completed'; if (t.status === 'completed') t.co = new Date().toISOString(); t.up = new Date().toISOString(); save(); render(); toast(t.status === 'completed' ? 'Task completed ✅' : 'Task reopened', 'ok'); }
function tpin(id) { const t = tasks.find(t => t.id === id); if (!t) return; t.pinned = !t.pinned; t.up = new Date().toISOString(); save(); render(); toast(t.pinned ? 'Task pinned 📌' : 'Unpinned', 'inf'); }
function del(id) { if (!confirm('Delete this task?')) return; tasks = tasks.filter(t => t.id !== id); sel.delete(id); save(); render(); ubb(); toast('Task deleted', 'inf'); }
function tsel(id) { sel.has(id) ? sel.delete(id) : sel.add(id); ubb(); const c = document.getElementById(`tc-${id}`); if (c) c.classList.toggle('sel', sel.has(id)); }
function cs() { sel.clear(); ubb(); render(); }
function ubb() { const bar = document.getElementById('bb'), cnt = sel.size; bar.classList.toggle('show', cnt > 0); document.getElementById('bbc').textContent = `${cnt} selected`; }
function ba(a) { if (!sel.size) return; if (a === 'delete') { if (!confirm(`Delete ${sel.size} tasks?`)) return; tasks = tasks.filter(t => !sel.has(t.id)); toast(`${sel.size} tasks deleted`, 'inf'); } else { tasks.forEach(t => { if (sel.has(t.id)) { t.status = a; if (a === 'completed') t.co = new Date().toISOString(); t.up = new Date().toISOString(); } }); toast(`${sel.size} tasks marked as ${a}`, 'ok'); } sel.clear(); save(); render(); ubb(); }

function openM(id = null) { eid = id; atab = 'details'; const t = id ? tasks.find(t => t.id === id) : null; document.getElementById('mTitle').textContent = t ? 'Edit Task' : 'New Task'; document.getElementById('mTabs').style.display = 'none'; rmd(t); rmf(false); document.getElementById('mo').classList.add('open'); }
function ovm(id) { eid = id; atab = 'details'; const t = tasks.find(t => t.id === id); if (!t) return; document.getElementById('mTitle').textContent = 'Task Details'; document.getElementById('mTabs').style.display = 'flex'; utb(t); rmd(t, true); rmf(true); document.getElementById('mo').classList.add('open'); }
function utb(t) { document.getElementById('stBdg').textContent = t.subtasks.length ? ` (${t.subtasks.length})` : ''; document.getElementById('cmBdg').textContent = t.comments.length ? ` (${t.comments.length})` : ''; }
function stab(tab, btn) { atab = tab; document.querySelectorAll('.mtab').forEach(b => b.classList.remove('act')); btn.classList.add('act'); const t = eid ? tasks.find(t => t.id === eid) : null; if (tab === 'details') rmd(t, true); if (tab === 'subtasks') rst(t); if (tab === 'comments') rct(t); rmf(eid !== null); }
function rmd(t, vm = false) {
    const doc = document.getElementById('mBody');
    if (vm && t) {
        doc.innerHTML = `<div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:.9rem">
      <span class="bdg ${pbc[t.priority]}">${pla[t.priority]} ${t.priority}</span>
      <span class="bdg ${sbc[t.status]}">${sla[t.status]}</span>
      ${t.due ? `<span class="bdg" style="background:var(--bg);color:var(--tx2);border:1px solid var(--bor)">📅 ${fmt(t.due)}</span>` : ''}
      ${t.pinned ? `<span class="bdg" style="background:var(--wal);color:var(--wa);border:1px solid rgba(217,119,6,.2)">📌 Pinned</span>` : ''}
      ${isOv(t) ? `<span class="bdg" style="background:var(--erl);color:var(--er);border:1px solid rgba(220,38,38,.2)">⚠️ Overdue</span>` : ''}
    </div>
    <h3 style="font-size:1rem;font-weight:700;margin-bottom:.45rem;line-height:1.4">${t.title}</h3>
    ${t.desc ? `<p style="font-size:.85rem;color:var(--tx2);line-height:1.6;margin-bottom:.9rem">${t.desc}</p>` : ''}
    ${(() => { const p = gp(t.project); return p ? `<div style="font-size:.78rem;color:var(--tx2);margin-bottom:.7rem">📁 <span style="font-weight:600;color:${p.color}">${p.icon} ${p.name}</span></div>` : '' })()}
    ${t.labels.length ? `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:.7rem">${t.labels.map(lid => { const l = gl(lid); return l ? `<span style="padding:3px 9px;border-radius:5px;font-size:.68rem;font-weight:600;background:${l.color}18;color:${l.color};border:1px solid ${l.color}30">${l.name}</span>` : '' }).join('')}</div>` : ''}
    ${t.est ? `<div style="font-size:.76rem;color:var(--mu);margin-bottom:.7rem">⏱ Estimated: ${t.est} min</div>` : ''}
    <div style="display:flex;gap:12px;border-top:1px solid var(--bor);padding-top:.7rem;margin-top:.9rem">
      <div style="font-size:.72rem;color:var(--mu)">Created: ${new Date(t.cr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
      ${t.co ? `<div style="font-size:.72rem;color:var(--ok)">Completed: ${new Date(t.co).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>` : ''}
    </div>
    <button class="btn btc" onclick="openM(${t.id})" style="margin-top:.9rem;font-size:.78rem;padding:6px 13px">✏️ Edit Task</button>`;
        return;
    }
    const is = !!t;
    doc.innerHTML = `<div class="fg"><label class="fl">Title *</label><input class="fi" id="fT" value="${is ? t.title : ''}" placeholder="What needs to be done?"/></div>
  <div class="fg"><label class="fl">Description</label><textarea class="fta" id="fD" rows="3" placeholder="Add more details…">${is ? (t.desc || '') : ''}</textarea></div>
  <div class="fr">
    <div class="fg"><label class="fl">Priority</label><select class="fse" id="fP">
      <option value="critical" ${is && t.priority === 'critical' ? 'selected' : ''}>🔴 Critical</option>
      <option value="high" ${!is || t.priority === 'high' ? 'selected' : ''}>🟠 High</option>
      <option value="medium" ${is && t.priority === 'medium' ? 'selected' : ''}>🟡 Medium</option>
      <option value="low" ${is && t.priority === 'low' ? 'selected' : ''}>🟢 Low</option>
    </select></div>
    <div class="fg"><label class="fl">Status</label><select class="fse" id="fS">
      <option value="todo" ${!is || t.status === 'todo' ? 'selected' : ''}>To Do</option>
      <option value="in-progress" ${is && t.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
      <option value="review" ${is && t.status === 'review' ? 'selected' : ''}>In Review</option>
      <option value="completed" ${is && t.status === 'completed' ? 'selected' : ''}>Completed</option>
      <option value="cancelled" ${is && t.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
    </select></div>
  </div>
  <div class="fr">
    <div class="fg"><label class="fl">Due Date</label><input type="date" class="fi" id="fDu" value="${is ? (t.due || '') : td()}"/></div>
    <div class="fg"><label class="fl">Est. Time (min)</label><input type="number" class="fi" id="fE" value="${is ? (t.est || '') : ''}" placeholder="e.g. 60"/></div>
  </div>
  <div class="fg"><label class="fl">Project</label><select class="fse" id="fPj">
    <option value="">No Project</option>
    ${PROJS.map(p => `<option value="${p.id}" ${is && t.project === p.id ? 'selected' : ''}>${p.icon} ${p.name}</option>`).join('')}
  </select></div>
  <div class="fg"><label class="fl">Labels</label><div class="lc" id="lc">
    ${LABS.map(l => { const act = is && t.labels.includes(l.id); return `<div class="lch ${act ? '' : 'off'}" style="background:${l.color}18;color:${l.color};border-color:${l.color}40" onclick="tlch('${l.id}',this)">${l.name}</div>`; }).join('')}
  </div></div>`;
}

function rmf(isV) { const f = document.getElementById('mFoot'); if (isV && atab !== 'details') { f.innerHTML = ''; return; } f.innerHTML = `<button class="btn btc" onclick="closeM()">Cancel</button><button class="btn btp" onclick="saveT()">${eid && atab === 'details' ? '💾 Save Changes' : '✅ Create Task'}</button>`; }

function tlch(lid, el) { el.classList.toggle('off'); }

function saveT() {
    const ti = document.getElementById('fT')?.value?.trim();
    if (!ti) { toast('Title is required!', 'er'); return; }
    const sl = [...document.querySelectorAll('#lc .lch:not(.off)')].map(el => LABS.find(l => el.textContent === l.name)?.id).filter(Boolean);
    const payload = { title: ti, desc: document.getElementById('fD')?.value || '', priority: document.getElementById('fP').value, status: document.getElementById('fS').value, due: document.getElementById('fDu').value || null, est: parseInt(document.getElementById('fE')?.value) || 0, project: document.getElementById('fPj').value || null, labels: sl, up: new Date().toISOString() };
    if (eid) { const idx = tasks.findIndex(t => t.id === eid); if (idx !== -1) { tasks[idx] = { ...tasks[idx], ...payload }; if (payload.status === 'completed' && !tasks[idx].co) tasks[idx].co = new Date().toISOString(); } toast('Task updated ✏️', 'ok'); }
    else { tasks.unshift({ id: nid++, ...payload, pinned: false, subtasks: [], comments: [], cr: new Date().toISOString() }); toast('Task created! 🎉', 'ok'); }
    save(); closeM(); render();
}

function rst(t) { if (!t) return; const doc = document.getElementById('mBody'); const pct = sp(t); doc.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:.73rem;color:var(--mu);margin-bottom:4px"><span>Progress</span><span>${t.subtasks.filter(s => s.done).length} / ${t.subtasks.length} done</span></div><div class="sbt" style="height:6px;margin-bottom:.9rem"><div class="sbf2" style="width:${pct}%"></div></div><div class="sl" id="stl">${t.subtasks.length ? t.subtasks.map(s => `<div class="si"><div class="sc2 ${s.done ? 'dn' : ''}" onclick="tst2(${t.id},'${s.id}')">${s.done ? '✓' : ''}</div><div class="stl ${s.done ? 'dn' : ''}">${s.tx}</div><button onclick="dst(${t.id},'${s.id}')" style="background:none;border:none;cursor:pointer;color:var(--mu);font-size:.82rem;padding:2px">✕</button></div>`).join('') : `<div style="text-align:center;padding:1.4rem;color:var(--mu);font-size:.82rem">No subtasks yet.</div>`}</div><div class="sa"><input class="fi" id="stIn" placeholder="Add subtask… (Enter)" onkeydown="if(event.key==='Enter')ast(${t.id})"/><button class="btn btp" onclick="ast(${t.id})">＋</button></div>`; }
function rct(t) { if (!t) return; const doc = document.getElementById('mBody'); doc.innerHTML = `<div class="cl">${t.comments.length ? t.comments.map(c => `<div class="ci"><div class="ca2">${c.au.slice(0, 2).toUpperCase()}</div><div class="cb"><div class="cm"><span class="cau">${c.au}</span><span class="cti">${c.ti}</span></div><div class="ctx">${c.tx}</div></div></div>`).join('') : `<div style="text-align:center;padding:1.4rem;color:var(--mu);font-size:.82rem">No comments yet.</div>`}</div><div class="cadd"><input class="fi" id="cmIn" placeholder="Write a comment… (Enter)" onkeydown="if(event.key==='Enter')ac(${t.id})"/><button class="btn btp" onclick="ac(${t.id})">Send</button></div>`; }

function ast(tid) { const inp = document.getElementById('stIn'); const tx = inp?.value?.trim(); if (!tx) return; const t = tasks.find(t => t.id === tid); if (!t) return; t.subtasks.push({ id: 's' + Date.now(), tx, done: false }); t.up = new Date().toISOString(); save(); rst(t); utb(t); }
function tst2(tid, sid) { const t = tasks.find(t => t.id === tid); if (!t) return; const s = t.subtasks.find(s => s.id === sid); if (s) s.done = !s.done; t.up = new Date().toISOString(); save(); rst(t); }
function dst(tid, sid) { const t = tasks.find(t => t.id === tid); if (!t) return; t.subtasks = t.subtasks.filter(s => s.id !== sid); save(); rst(t); utb(t); }
function ac(tid) { const inp = document.getElementById('cmIn'); const tx = inp?.value?.trim(); if (!tx) return; const t = tasks.find(t => t.id === tid); if (!t) return; t.comments.push({ id: 'c' + Date.now(), au: 'Aryan Sharma', tx, ti: 'just now' }); t.up = new Date().toISOString(); save(); rct(t); utb(t); }

function closeM() { document.getElementById('mo').classList.remove('open'); eid = null; }
function closeMBG(e) { if (e.target.id === 'mo') closeM(); }
function sv(v, el) { cv = v; document.querySelectorAll('.ni').forEach(n => n.classList.remove('act')); if (el) el.classList.add('act'); else document.querySelectorAll(`[data-v="${v}"]`).forEach(n => n.classList.add('act')); const titles = { all: 'All Tasks', today: "Today's Tasks", active: 'Active Tasks', completed: 'Completed', overdue: 'Overdue Tasks', pinned: 'Pinned Tasks' }; document.getElementById('pgTitle').textContent = titles[v] || PROJS.find(p => `p_${p.id}` === v)?.name || 'Tasks'; render(); }
function slv(v, btn) { cl = v; document.querySelectorAll('.vb').forEach(b => b.classList.remove('act')); btn.classList.add('act'); render(); }
function openSB() { document.getElementById('sb').classList.add('open'); document.getElementById('sov').classList.add('show'); }
function closeSB() { document.getElementById('sb').classList.remove('open'); document.getElementById('sov').classList.remove('show'); }
function toast(msg, type = 'inf') { const c = document.getElementById('tc2'); const t = document.createElement('div'); t.className = `tst ${type}`; t.textContent = msg; c.appendChild(t); setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300); }, 2500); }
render();