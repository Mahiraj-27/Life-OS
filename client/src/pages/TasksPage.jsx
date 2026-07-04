import { useState, useRef, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import Icon from '../components/Icon';
import TaskModal from '../modals/TaskModal';
import NoteModal from '../modals/NoteModal';
import { ConfirmDialog, EmptyState } from '../components/ui/States';
import { relativeDate, todayISO } from '../utils/index';
import { useModal } from '../hooks/useModal';

const tagColorKey    = { DSA: 'accent', Career: 'accentPink', Dev: 'accentBlue', Study: 'accentEmerald', Personal: 'accent', Other: 'textMuted' };
const priorityColor  = { high: '#ef4444', med: '#f59e0b', low: '#10b981' };
const STATUS_META    = {
  'Todo':        { badge: (t) => t.accent        },
  'In Progress': { badge: (t) => t.accentBlue    },
  'Done':        { badge: (t) => t.accentEmerald },
};
const COLUMNS = ['Todo', 'In Progress', 'Done'];

const TaskBadge   = ({ priority }) => <span className="badge" style={{ background: `${priorityColor[priority]}18`, color: priorityColor[priority] }}>{priority}</span>;
const TagBadge    = ({ tag, t })   => { const c = t[tagColorKey[tag] || 'accent']; return <span className="badge" style={{ background: `${c}15`, color: c }}>{tag}</span>; };

const TasksPage = ({ t, isDark, autoOpen, clearAutoOpen }) => {
  const { state, actions } = useApp();
  const [view,         setView]         = useState('list');
  const [taskModal,    setTaskModal]    = useState({ open: false, data: null });
  const [noteModal,    setNoteModal]    = useState({ open: false, data: null });
  const [confirm,      setConfirm]      = useState({ open: false, id: null, type: null });
  const [filter,       setFilter]       = useState('all');     // all | high | med | low
  const [search,       setSearch]       = useState('');
  const [notesSearch,  setNotesSearch]  = useState('');
  const dragTask = useRef(null);

  // Auto-open modal when navigated from Dashboard quick-action
  useEffect(() => {
    if (autoOpen === 'task') { setTaskModal({ open: true, data: null }); clearAutoOpen?.(); }
    if (autoOpen === 'note') { setNoteModal({ open: true, data: null }); clearAutoOpen?.(); }
  }, [autoOpen]);

  // ── Filtered tasks ──────────────────────────────────────────
  const filteredTasks = state.tasks.filter((t) => {
    const matchesPriority = filter === 'all' || t.priority === filter;
    const matchesSearch   = !search || t.title.toLowerCase().includes(search.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  const tasksByStatus = {
    'Todo':        filteredTasks.filter((t) => t.status === 'Todo'),
    'In Progress': filteredTasks.filter((t) => t.status === 'In Progress'),
    'Done':        filteredTasks.filter((t) => t.status === 'Done'),
  };

  // ── Filtered notes ──────────────────────────────────────────
  const filteredNotes = state.notes.filter((n) =>
    !notesSearch || n.title.toLowerCase().includes(notesSearch.toLowerCase()) || n.content.toLowerCase().includes(notesSearch.toLowerCase())
  );

  // ── Drag and drop ───────────────────────────────────────────
  const onDragStart  = (taskId)     => { dragTask.current = taskId; };
  const onDragOver   = (e)          => { e.preventDefault(); };
  const onDrop       = (col)        => {
    if (dragTask.current) { actions.moveTask(dragTask.current, col); dragTask.current = null; }
  };

  // ── Handlers ────────────────────────────────────────────────
  const handleSaveTask = async (form) => {
    if (form.id) { await actions.editTask(form.id, form); }
    else         { await actions.addTask(form); }
  };

  const handleSaveNote = async (form) => {
    if (form.id) { await actions.editNote(form.id, form); }
    else         { await actions.addNote(form); }
  };

  const handleConfirmDelete = async () => {
    if (confirm.type === 'task') await actions.removeTask(confirm.id);
    if (confirm.type === 'note') await actions.removeNote(confirm.id);
    setConfirm({ open: false, id: null, type: null });
  };

  const relDate = (iso) => {
    const label = relativeDate(iso);
    const overdue = iso < todayISO() && label !== 'Today';
    return { label, overdue };
  };

  return (
    <div style={{ padding: 24 }} className="animate-fade-in">

      {/* ── Header ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: t.text }}>Tasks & Notes</h2>

        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: 280 }}>
          <Icon name="search" size={13} color={t.textDim} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
          <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks…" style={{ paddingLeft: 30, height: 34, fontSize: 12.5 }} />
        </div>

        {/* Priority filter */}
        {['all','high','med','low'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={filter === f ? 'btn-primary' : 'btn-ghost'}
            style={{ fontSize: 11.5, padding: '6px 12px' }}>
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {['list','kanban'].map((v) => (
            <button key={v} className={view === v ? 'btn-primary' : 'btn-ghost'} style={{ fontSize: 12, padding: '7px 14px' }} onClick={() => setView(v)}>
              {v === 'list' ? '📋 List' : '📊 Kanban'}
            </button>
          ))}
          <button className="btn-primary" style={{ fontSize: 12, padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 6 }}
            onClick={() => setTaskModal({ open: true, data: null })}>
            <Icon name="plus" size={12} />New Task
          </button>
        </div>
      </div>

      {/* ── List View ── */}
      {view === 'list' && (
        filteredTasks.length === 0
          ? <EmptyState icon="📋" title="No tasks found" subtitle={search ? 'Try a different search term.' : 'Create your first task to get started!'} action={{ label: '+ Add Task', onClick: () => setTaskModal({ open: true, data: null }) }} t={t} />
          : <div className="card" style={{ marginBottom: 20 }}>
              <table>
                <thead><tr><th>Task</th><th>Tag</th><th>Priority</th><th>Due</th><th>Status</th><th></th></tr></thead>
                <tbody>
                  {filteredTasks.map((task) => {
                    const { label, overdue } = relDate(task.dueDate);
                    const bc = STATUS_META[task.status]?.badge(t) || t.accent;
                    return (
                      <tr key={task.id} style={{ cursor: 'pointer' }}>
                        <td style={{ fontWeight: 500 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div onClick={() => actions.toggleTask(task.id)}
                              style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${task.done ? t.accentEmerald : t.border}`, background: task.done ? t.accentEmerald : 'transparent', flexShrink: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all .2s' }}>
                              {task.done && <svg viewBox="0 0 10 10" style={{ width: 8 }}><polyline points="1,5 4,8 9,2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>}
                            </div>
                            <span style={{ textDecoration: task.done ? 'line-through' : 'none', color: task.done ? t.textMuted : t.text }}>{task.title}</span>
                          </div>
                        </td>
                        <td><TagBadge tag={task.tag} t={t} /></td>
                        <td><TaskBadge priority={task.priority} /></td>
                        <td style={{ color: overdue ? '#ef4444' : t.textMuted, fontFamily: 'JetBrains Mono', fontSize: 12 }}>{label}{overdue ? ' ⚠' : ''}</td>
                        <td><span className="badge" style={{ background: `${bc}15`, color: bc }}>{task.status}</span></td>
                        <td>
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button onClick={() => setTaskModal({ open: true, data: task })} className="btn-ghost" style={{ padding: '3px 7px', border: 'none', fontSize: 11 }}>Edit</button>
                            <button onClick={() => setConfirm({ open: true, id: task.id, type: 'task' })} style={{ padding: '3px 7px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 11 }}>Del</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
      )}

      {/* ── Kanban View ── */}
      {view === 'kanban' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
          {COLUMNS.map((col) => {
            const dotColor = STATUS_META[col].badge(t);
            return (
              <div key={col} className="kanban-col"
                onDragOver={onDragOver}
                onDrop={() => onDrop(col)}
                style={{ minHeight: 240, transition: 'background .2s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: dotColor }} />
                  <span className="font-display" style={{ fontWeight: 700, fontSize: 13, color: t.text }}>{col}</span>
                  <span className="tag" style={{ background: `${dotColor}15`, color: dotColor, marginLeft: 'auto' }}>{tasksByStatus[col].length}</span>
                </div>
                {tasksByStatus[col].map((task) => (
                  <div key={task.id} className="card" style={{ marginBottom: 10, padding: 14, cursor: 'grab' }}
                    draggable onDragStart={() => onDragStart(task.id)}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: t.text, marginBottom: 8 }}>{task.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <TagBadge tag={task.tag} t={t} />
                      <TaskBadge priority={task.priority} />
                      <span style={{ marginLeft: 'auto', fontSize: 10, color: t.textMuted, fontFamily: 'JetBrains Mono' }}>{relativeDate(task.dueDate)}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                      <button onClick={() => setTaskModal({ open: true, data: task })} className="btn-ghost" style={{ flex: 1, padding: '4px', border: 'none', fontSize: 11 }}>Edit</button>
                      <button onClick={() => actions.toggleTask(task.id)} className="btn-ghost" style={{ flex: 1, padding: '4px', border: 'none', fontSize: 11, color: task.done ? '#ef4444' : t.accentEmerald }}>
                        {task.done ? 'Undo' : '✓ Done'}
                      </button>
                    </div>
                  </div>
                ))}
                <button className="btn-ghost" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, marginTop: 8 }}
                  onClick={() => setTaskModal({ open: true, data: { status: col } })}>
                  <Icon name="plus" size={12} />Add task
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Notes Section ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <h3 className="font-display" style={{ fontSize: 18, fontWeight: 800, color: t.text }}>Notes</h3>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ position: 'relative' }}>
            <Icon name="search" size={13} color={t.textDim} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
            <input className="input" value={notesSearch} onChange={(e) => setNotesSearch(e.target.value)} placeholder="Search notes…" style={{ paddingLeft: 30, height: 34, fontSize: 12.5, width: 200 }} />
          </div>
          <button className="btn-primary" style={{ fontSize: 12, padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 6 }}
            onClick={() => setNoteModal({ open: true, data: null })}>
            <Icon name="plus" size={12} />New Note
          </button>
        </div>
      </div>

      {filteredNotes.length === 0
        ? <EmptyState icon="📝" title="No notes yet" subtitle="Capture your thoughts, code snippets, and ideas." action={{ label: '+ New Note', onClick: () => setNoteModal({ open: true, data: null }) }} t={t} />
        : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
            {filteredNotes.map((note) => {
              const color = t[note.colorKey] || t.accent;
              const dateLabel = new Date(note.updatedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
              return (
                <div key={note.id} className="card" style={{ padding: 18, borderLeft: `3px solid ${color}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span className="badge" style={{ background: `${color}18`, color }}>{note.tag}</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-ghost" style={{ padding: '4px 8px', border: 'none', fontSize: 11 }}>✨ AI</button>
                      <button className="btn-ghost" style={{ padding: '4px 8px', border: 'none', fontSize: 11 }}
                        onClick={() => setNoteModal({ open: true, data: note })}>Edit</button>
                      <button onClick={() => setConfirm({ open: true, id: note.id, type: 'note' })}
                        style={{ padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 11 }}>Del</button>
                    </div>
                  </div>
                  <div className="font-display" style={{ fontWeight: 700, fontSize: 14, color: t.text, marginBottom: 8 }}>{note.title}</div>
                  <div style={{ fontSize: 12.5, color: t.textMuted, lineHeight: 1.6, marginBottom: 12 }}>{note.content}</div>
                  <div style={{ fontSize: 11, color: t.textDim, fontFamily: 'JetBrains Mono' }}>{dateLabel}</div>
                </div>
              );
            })}
          </div>
      }

      {/* Modals */}
      <TaskModal    open={taskModal.open} onClose={() => setTaskModal({ open: false, data: null })} onSave={handleSaveTask} initial={taskModal.data} t={t} isDark={isDark} />
      <NoteModal    open={noteModal.open} onClose={() => setNoteModal({ open: false, data: null })} onSave={handleSaveNote} initial={noteModal.data} t={t} isDark={isDark} />
      <ConfirmDialog open={confirm.open} title="Delete this?" message="This action cannot be undone." onConfirm={handleConfirmDelete} onCancel={() => setConfirm({ open: false })} t={t} isDark={isDark} danger />
    </div>
  );
};

export default TasksPage;
