// src/pages/ExpensesPage.jsx — fully dynamic
import { useApp } from '../contexts/AppContext';
import { BarChart, PieChart } from '../components/Charts';
import ExpenseModal from '../modals/ExpenseModal';
import { ConfirmDialog, EmptyState } from '../components/ui/States';
import { useModal } from '../hooks/useModal';
import { useConfirm } from '../hooks/useConfirm';
import Icon from '../components/Icon';
import { fmtINR } from '../utils/index';

const CAT_COLORS = {
  Food: 'accentPink', Transport: 'accentBlue', 'Books/Course': 'accentEmerald',
  Entertainment: null, Health: 'accent', Income: 'accentEmerald',
};
const CAT_FIXED = { Entertainment: '#f59e0b' };
const CAT_ICON  = { Food:'🍕', Transport:'🚌', 'Books/Course':'📚', Entertainment:'🎮', Health:'💊', Income:'💰', Other:'📦' };

const ExpensesPage = ({ t, isDark, navigate }) => {
  const { state, actions, weeklyExpenseData, expenseSummary } = useApp();
  const { expenses } = state;

  const modal   = useModal(null);
  const confirm = useConfirm();

  const curMonth = new Date().toISOString().slice(0, 7);
  const monthlyIncome = expenses.filter(e => e.type==='income' && e.date?.startsWith(curMonth)).reduce((s,e)=>s+e.amount,0);
  const monthlySpend  = expenses.filter(e => e.type==='expense'&& e.date?.startsWith(curMonth)).reduce((s,e)=>s+e.amount,0);
  const savings       = monthlyIncome - monthlySpend;

  const summaryCards = [
    { label:'Monthly Income', value: fmtINR(monthlyIncome), sub:'This month', colorKey:'accentEmerald', icon:'💰' },
    { label:'Monthly Spend',  value: fmtINR(monthlySpend),  sub:`${monthlyIncome ? Math.round((monthlySpend/monthlyIncome)*100) : 0}% of income`, colorKey:'accentBlue', icon:'💳' },
    { label:'Savings',        value: fmtINR(Math.max(savings,0)), sub:'This month', colorKey:'accent', icon:'🏦' },
  ];

  const barColors = [t.accent,t.accentBlue,t.accentEmerald,t.accent,t.accentPink,t.accentBlue,t.accentEmerald];

  const pieSlices = expenseSummary.map(c => ({
    value: c.pct,
    color: CAT_FIXED[c.name] ?? t[CAT_COLORS[c.name] || 'accent'] ?? t.accent,
  }));

  const handleSave = (form) => {
    if (form.id) actions.editExpense(form.id, form);
    else         actions.addExpense(form);
  };

  // Recent transactions (last 10)
  const recent = [...expenses].sort((a,b) => (b.date||'').localeCompare(a.date||'')).slice(0,10);

  return (
    <div style={{ padding: 24 }} className="animate-fade-in">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 24 }}>
        <h2 className="font-display" style={{ fontSize: 22, fontWeight: 800, color: t.text }}>Expenses</h2>
        <button className="btn-primary" style={{ fontSize:12, padding:'8px 14px', display:'flex', alignItems:'center', gap:6 }}
          onClick={() => modal.openModal(null)}>
          <Icon name="plus" size={12}/>Add Transaction
        </button>
      </div>

      {/* Summary cards */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:14, marginBottom:20 }}>
        {summaryCards.map((m,i) => (
          <div key={i} className="card" style={{ padding:18 }}>
            <div style={{ fontSize:24, marginBottom:10 }}>{m.icon}</div>
            <div className="font-display" style={{ fontWeight:800, fontSize:24, color:t[m.colorKey] }}>{m.value}</div>
            <div style={{ fontSize:13, fontWeight:500, color:t.text, marginTop:4 }}>{m.label}</div>
            <div style={{ fontSize:12, color:t.textMuted, marginTop:2 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:20, marginBottom:20 }}>
        {/* Donut */}
        <div className="card" style={{ padding:20 }}>
          <div className="section-title" style={{ marginBottom:4 }}>Spending Categories</div>
          <div className="section-subtitle" style={{ marginBottom:16 }}>This month's breakdown</div>
          {expenseSummary.length === 0 ? (
            <div style={{ textAlign:'center', color:t.textMuted, fontSize:13, padding:'20px 0' }}>No expenses this month.</div>
          ) : (
            <div style={{ display:'flex', alignItems:'center', gap:20, justifyContent:'center' }}>
              <PieChart slices={pieSlices} size={130}/>
              <div>
                {expenseSummary.map((c,i) => {
                  const color = CAT_FIXED[c.name] ?? t[CAT_COLORS[c.name]||'accent'] ?? t.accent;
                  return (
                    <div key={i} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                      <div style={{ width:10, height:10, borderRadius:'50%', background:color, flexShrink:0 }}/>
                      <span style={{ fontSize:12.5, color:t.text, minWidth:100 }}>{c.name}</span>
                      <span className="font-mono" style={{ fontSize:12, color:t.textMuted, marginLeft:'auto' }}>{fmtINR(c.amount)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Weekly bar + category bars */}
        <div className="card" style={{ padding:20 }}>
          <div className="section-title" style={{ marginBottom:4 }}>Weekly Spending</div>
          <div className="section-subtitle" style={{ marginBottom:16 }}>
            {fmtINR(weeklyExpenseData.reduce((s,d)=>s+d.value,0))} this week
          </div>
          <BarChart data={weeklyExpenseData} colors={barColors} isDark={isDark}/>
          {expenseSummary.length > 0 && (
            <div style={{ marginTop:16 }}>
              {expenseSummary.map((c,i) => {
                const color  = CAT_FIXED[c.name] ?? t[CAT_COLORS[c.name]||'accent'] ?? t.accent;
                const danger = c.pct > 80;
                return (
                  <div key={i} style={{ marginBottom:10 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                      <span style={{ fontSize:12, color:t.text }}>{CAT_ICON[c.name]||'📦'} {c.name}</span>
                      <span className="font-display" style={{ fontSize:11, color:danger?'#ef4444':t.textMuted, fontWeight:600 }}>{c.pct}%</span>
                    </div>
                    <div className="progress-bar" style={{ height:5 }}>
                      <div className="progress-fill" style={{ width:`${c.pct}%`, background:danger?'#ef4444':color }}/>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent transactions table */}
      <div className="card">
        <div style={{ padding:'16px 20px 12px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div className="section-title">Recent Transactions</div>
          <span style={{ fontSize:12, color:t.textMuted }}>{expenses.length} total</span>
        </div>
        {recent.length === 0 ? (
          <EmptyState icon="💳" title="No transactions yet"
            subtitle="Add your first income or expense."
            action={{ label:'+ Add Transaction', onClick:()=>modal.openModal(null) }} t={t} />
        ) : (
          <table>
            <thead><tr><th>Description</th><th>Category</th><th>Type</th><th>Date</th><th>Amount</th><th></th></tr></thead>
            <tbody>
              {recent.map(e => (
                <tr key={e.id}>
                  <td style={{ fontWeight:500 }}>{e.title}</td>
                  <td><span className="badge" style={{ background:`${t.accent}12`, color:t.accent, fontSize:10 }}>{e.category}</span></td>
                  <td><span className="badge" style={{ background:e.type==='income'?`${t.accentEmerald}15`:`#ef444415`, color:e.type==='income'?t.accentEmerald:'#ef4444', fontSize:10 }}>{e.type}</span></td>
                  <td className="font-mono" style={{ fontSize:12, color:t.textMuted }}>{e.date}</td>
                  <td className="font-mono" style={{ fontWeight:700, color:e.type==='income'?t.accentEmerald:'#ef4444' }}>
                    {e.type==='income'?'+':'-'}{fmtINR(e.amount)}
                  </td>
                  <td>
                    <div style={{ display:'flex', gap:4 }}>
                      <button onClick={()=>modal.openModal(e)} className="btn-ghost" style={{ padding:'3px 7px', border:'none', fontSize:11 }}>Edit</button>
                      <button onClick={()=>confirm.confirm(()=>actions.removeExpense(e.id))}
                        style={{ padding:'3px 7px', background:'none', border:'none', cursor:'pointer', color:'#ef4444', fontSize:11 }}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ExpenseModal open={modal.open} onClose={modal.closeModal} onSave={handleSave}
        initial={modal.data} t={t} isDark={isDark}/>
      <ConfirmDialog open={confirm.isOpen} title="Delete transaction?"
        message="This cannot be undone." danger
        onConfirm={confirm.onConfirm} onCancel={confirm.onCancel} t={t} isDark={isDark}/>
    </div>
  );
};

export default ExpensesPage;
