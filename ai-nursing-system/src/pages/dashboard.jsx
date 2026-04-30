// AI Nursing System: Dashboard Page
(function(){
  var C = {
    bg: '#0f1117', bgElevated: '#1a1d27', border: '#2a2d3a',
    text: '#e8e8ec', textSec: '#9ca3af', textMuted: '#6b7280',
    primary: '#00C9A7', danger: '#ef4444', warning: '#f59e0b', info: '#3b82f6', ai: '#7c5cfc',
  };

  var patients = [
    { bed: '3', name: '李明华', age: 68, gender: '男', diag: '2型糖尿病伴周围神经病变', level: '一级', levelColor: 'yellow', status: '观察', statusColor: C.warning, hr: 78, bp: '142/88', spo2: 97, aiFocus: true, sparkData: [36.5,36.6,36.8,36.7,36.9,36.8,37.0,36.8] },
    { bed: '7', name: '王秀芳', age: 72, gender: '女', diag: '腹腔镜胆囊切除术后', level: '特级', levelColor: 'red', status: '危重', statusColor: C.danger, hr: 92, bp: '130/82', spo2: 95, aiFocus: false, sparkData: [96,95,96,95,96,95,95,96] },
    { bed: '12', name: '陈志强', age: 55, gender: '男', diag: '胆囊结石待手术', level: '二级', levelColor: 'green', status: '稳定', statusColor: C.primary, hr: 72, bp: '128/80', spo2: 98, aiFocus: false, sparkData: [128,130,128,126,128,130,128,128] },
    { bed: '15', name: '刘建国', age: 63, gender: '男', diag: '高血压3级 极高危', level: '一级', levelColor: 'yellow', status: '观察', statusColor: C.warning, hr: 88, bp: '160/95', spo2: 96, aiFocus: false, sparkData: [155,158,160,162,160,158,160,160] },
    { bed: '18', name: '孙丽娟', age: 45, gender: '女', diag: '甲状腺结节术后恢复', level: '二级', levelColor: 'green', status: '稳定', statusColor: C.primary, hr: 68, bp: '118/76', spo2: 99, aiFocus: false, sparkData: [99,99,98,99,99,99,99,99] },
  ];

  var tasks = [
    { time: '08:30', bed: '7床', text: '静脉输液 - 头孢呋辛 2g', priority: '紧急', done: false },
    { time: '09:00', bed: '12床', text: '伤口换药', priority: '常规', done: true },
    { time: '10:00', bed: '3床', text: '采血标本', priority: '紧急', done: false },
    { time: '14:00', bed: '15床', text: '术前准备', priority: '常规', done: false },
    { time: '15:30', bed: '7床', text: '血糖监测', priority: '可选', done: false },
    { time: '16:00', bed: '3床', text: '胰岛素注射 10U', priority: '紧急', done: false },
  ];

  function PatientCard(p) {
    var cardStyle = {
      backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
      borderRadius: 10, padding: 14, color: C.text, position: 'relative',
    };
    if (p.aiFocus) {
      cardStyle.border = '1.5px solid ' + C.ai;
      cardStyle.boxShadow = '0 0 12px rgba(124,92,252,0.2)';
    }
    
    return React.createElement('div', { style: Object.assign({ marginBottom: 8, cursor: 'pointer' }, cardStyle) },
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
          React.createElement('span', { style: { fontSize: 22, fontWeight: 800, color: C.primary } }, p.bed + '床'),
          React.createElement('span', { style: { fontSize: 14, fontWeight: 600 } }, p.name),
          React.createElement('span', { style: { fontSize: 12, color: C.textSec } }, p.gender + ' ' + p.age + '岁')
        ),
        React.createElement('div', { style: { display: 'flex', gap: 6, alignItems: 'center' } },
          React.createElement('span', {
            style: { display: 'inline-block', padding: '2px 6px', borderRadius: 999, fontSize: 11, fontWeight: 500, backgroundColor: p.statusColor, color: '#fff' }
          }, p.status),
          p.aiFocus ? React.createElement('span', {
            style: { display: 'inline-block', padding: '2px 6px', borderRadius: 999, fontSize: 10, fontWeight: 600, backgroundColor: 'rgba(124,92,252,0.2)', color: C.ai }
          }, 'AI关注') : null
        )
      ),
      React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 10, lineHeight: 1.4 } }, p.diag),
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        React.createElement('div', { style: { display: 'flex', gap: 12, fontSize: 12 } },
          React.createElement('span', { style: { color: C.textSec } }, 'HR ' + p.hr),
          React.createElement('span', { style: { color: C.textSec } }, 'BP ' + p.bp),
          React.createElement('span', { style: { color: C.textSec } }, 'SpO₂ ' + p.spo2 + '%')
        ),
        React.createElement('div', {
          style: { display: 'inline-block', padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 500,
            backgroundColor: p.levelColor === 'red' ? 'rgba(239,68,68,0.2)' : p.levelColor === 'yellow' ? 'rgba(245,158,11,0.2)' : 'rgba(0,201,167,0.2)',
            color: p.levelColor === 'red' ? C.danger : p.levelColor === 'yellow' ? C.warning : C.primary }
        }, p.level + '护理')
      )
    );
  }

  function DashboardPage() {
    var completedCount = tasks.filter(function(t) { return t.done; }).length;
    var progressPct = Math.round((completedCount / tasks.length) * 100);
    var radius = 28;
    var circumference = 2 * Math.PI * radius;
    var offset = circumference - (progressPct / 100) * circumference;

    return React.createElement('div', {
      style: { display: 'grid', gridTemplateColumns: '35% 40% 25%', gap: 20, height: '100%' }
    },
      // Left column - My Patients
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', overflow: 'auto' } },
        React.createElement('div', {
          style: { fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }
        },
          React.createElement('span', { style: { fontSize: 16 } }, '◈'),
          '我的患者',
          React.createElement('span', { style: { marginLeft: 'auto', fontSize: 12, color: C.textSec } }, patients.length + '人')
        ),
        patients.map(function(p) { return React.createElement(PatientCard, { key: p.bed }, p); })
      ),

      // Middle column - Tasks & AI
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', overflow: 'auto' } },
        // AI Alert
        React.createElement('div', {
          style: {
            backgroundColor: 'rgba(124,92,252,0.08)', border: '1px solid rgba(124,92,252,0.3)',
            borderRadius: 10, padding: 14, marginBottom: 16,
            animation: 'slideIn 0.5s ease-out',
          }
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 } },
            React.createElement('span', { style: { color: C.ai, fontSize: 14 } }, '⟐'),
            React.createElement('span', { style: { fontSize: 13, fontWeight: 600, color: C.ai } }, 'AI 智能提醒')
          ),
          React.createElement('div', { style: { fontSize: 13, color: C.text, lineHeight: 1.5 } },
            '3床 ', React.createElement('strong', null, '李明华'), ' — 建议今日复查血常规，WBC趋势连续上升'
          ),
          React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 10 } },
            React.createElement('button', {
              style: { padding: '6px 12px', borderRadius: 6, border: 'none', backgroundColor: C.ai, color: '#fff', fontSize: 12, cursor: 'pointer', fontWeight: 500 }
            }, '查看详情'),
            React.createElement('button', {
              style: { padding: '6px 12px', borderRadius: 6, border: '1px solid ' + C.border, backgroundColor: 'transparent', color: C.textSec, fontSize: 12, cursor: 'pointer' }
            }, '忽略')
          )
        ),
        // Tasks
        React.createElement('div', {
          style: { fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }
        },
          React.createElement('span', { style: { fontSize: 16 } }, '▣'),
          '今日任务'
        ),
        tasks.map(function(t, idx) {
          var pColor = t.priority === '紧急' ? C.danger : t.priority === '常规' ? C.warning : C.textMuted;
          return React.createElement('div', {
            key: idx,
            style: {
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', backgroundColor: C.bgElevated,
              border: '1px solid ' + C.border, borderRadius: 8, marginBottom: 6,
              opacity: t.done ? 0.6 : 1,
            }
          },
            React.createElement('input', {
              type: 'checkbox', checked: t.done, readOnly: true,
              style: { width: 16, height: 16, accentColor: C.primary }
            }),
            React.createElement('span', {
              style: { fontSize: 12, fontFamily: 'monospace', color: C.textMuted, minWidth: 40 }
            }, t.time),
            React.createElement('span', {
              style: { fontSize: 11, padding: '1px 6px', borderRadius: 999, backgroundColor: pColor === C.danger ? 'rgba(239,68,68,0.15)' : pColor === C.warning ? 'rgba(245,158,11,0.15)' : 'transparent', color: pColor, fontWeight: 500 }
            }, t.priority),
            React.createElement('span', {
              style: { fontSize: 13, color: t.done ? C.textSec : C.text, flex: 1, textDecoration: t.done ? 'line-through' : 'none' }
            }, t.text)
          );
        })
      ),

      // Right column - Stats
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
        // Progress circle
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 16, textAlign: 'center' }
        },
          React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 12 } }, '今日完成'),
          React.createElement('svg', { width: 80, height: 80, style: { display: 'block', margin: '0 auto' } },
            React.createElement('circle', { cx: 40, cy: 40, r: radius, fill: 'none', stroke: '#2a2f43', strokeWidth: 6 }),
            React.createElement('circle', {
              cx: 40, cy: 40, r: radius, fill: 'none', stroke: C.primary, strokeWidth: 6,
              strokeDasharray: circumference, strokeDashoffset: offset,
              transform: 'rotate(-90 40 40)', strokeLinecap: 'round',
              style: { transition: 'stroke-dashoffset 0.5s ease' }
            }),
            React.createElement('text', { x: 40, y: 42, textAnchor: 'middle', fill: C.text, fontSize: 18, fontWeight: 700 }, completedCount + '/' + tasks.length)
          ),
          React.createElement('div', { style: { fontSize: 11, color: C.textMuted, marginTop: 4 } }, progressPct + '%')
        ),
        // AI stats
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 8 } }, 'AI辅助记录'),
          React.createElement('div', { style: { fontSize: 28, fontWeight: 800, color: C.ai } }, '8'),
          React.createElement('div', { style: { fontSize: 11, color: C.primary, marginTop: 2 } }, '比昨日 +2 ↑')
        ),
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 4 } }, '平均记录时间'),
          React.createElement('div', { style: { fontSize: 24, fontWeight: 800, color: C.text } }, '2.3', React.createElement('span', { style: { fontSize: 14, color: C.textSec, fontWeight: 400 } }, ' 分钟')),
          React.createElement('div', { style: { fontSize: 11, color: C.textMuted, marginTop: 2 } }, '传统方式: 5.8分钟')
        ),
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 4 } }, '待处理提醒'),
          React.createElement('div', { style: { fontSize: 24, fontWeight: 800, color: C.warning } }, '3'),
          React.createElement('div', { style: { fontSize: 11, color: C.textMuted, marginTop: 2 } }, '1条需紧急处理')
        )
      )
    );
  }

  Object.assign(window, { DashboardPage: DashboardPage });
})();
