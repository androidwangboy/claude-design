// AI Nursing System: Patient Detail Page
(function(){
  var C = {
    bg: '#0f1117', bgElevated: '#1a1d27', border: '#2a2d3a',
    text: '#e8e8ec', textSec: '#9ca3af', textMuted: '#6b7280',
    primary: '#00C9A7', danger: '#ef4444', warning: '#f59e0b', ai: '#7c5cfc',
  };

  function generateSparkline(base) {
    var arr = [];
    for (var i = 0; i < 24; i++) {
      arr.push(parseFloat((base + Math.sin(i/4)*2 + Math.cos(i/7)).toFixed(1)));
    }
    return arr;
  }

  function PatientDetailPage() {
    var tabState = React.useState('overview');
    var activeTab = tabState[0]; var setActiveTab = tabState[1];

    var vitals = [
      { label: '体温', value: '36.8°C', status: '正常', color: C.primary, spark: generateSparkline(36.5) },
      { label: '心率', value: '78 bpm', status: '正常', color: C.textSec, spark: generateSparkline(78) },
      { label: '血压', value: '142/88 mmHg', status: '偏高', color: C.warning, spark: generateSparkline(140) },
      { label: '血氧', value: '97%', status: '正常', color: C.textSec, spark: generateSparkline(97) },
      { label: '血糖', value: '8.2 mmol/L', status: '偏高', color: C.warning, spark: generateSparkline(7.8) },
      { label: '呼吸', value: '18次/分', status: '正常', color: C.textSec, spark: generateSparkline(18) },
    ];

    var nursingRecords = [
      { time: '14:30', type: '常规护理', content: '患者主诉足部麻木，已报告医生', ai: false },
      { time: '10:15', type: '血糖监测', content: '空腹血糖8.2，较昨日上升0.3', ai: true },
      { time: '08:00', type: '入院评估', content: '意识清楚，精神可，双肺呼吸音清', ai: true },
    ];

    var orders = [
      { name: '二甲双胍 500mg tid po', status: '已执行' },
      { name: '胰岛素 12U qd ac', status: '已执行' },
      { name: '维生素B12 500μg qd im', status: '待执行' },
      { name: '今日复查血常规', status: '待执行' },
    ];

    var tabs = [
      { key: 'overview', label: '概览' },
      { key: 'nursing', label: '护理记录' },
      { key: 'orders', label: '医嘱执行' },
    ];

    function renderTab() {
      if (activeTab === 'overview') {
        return React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 } },
          vitals.map(function(v, i) {
            return React.createElement('div', {
              key: i, style: {
                backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
                borderRadius: 10, padding: 14,
              }
            },
              React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 } },
                React.createElement('span', { style: { fontSize: 12, color: C.textSec } }, v.label),
                React.createElement('span', {
                  style: { width: 8, height: 8, borderRadius: '50%', background: v.color }
                })
              ),
              React.createElement('div', { style: { fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 8 } }, v.value),
              React.createElement('div', {
                style: { display: 'inline-block', padding: '2px 6px', borderRadius: 999, fontSize: 10,
                  background: v.color === C.warning ? 'rgba(245,158,11,0.15)' : 'rgba(0,201,167,0.15)',
                  color: v.color === C.warning ? C.warning : C.primary }
              }, v.status),
              React.createElement('div', { style: { marginTop: 10 } },
                React.createElement('svg', { width: '100%', height: 36, viewBox: '0 0 120 36', preserveAspectRatio: 'none' },
                  (function() {
                    var data = v.spark;
                    var min = Math.min.apply(null, data);
                    var max = Math.max.apply(null, data);
                    var range = (max - min) || 1;
                    var pts = data.map(function(val, idx) {
                      var x = (idx / (data.length - 1)) * 120;
                      var y = 36 - ((val - min) / range) * 32 - 2;
                      return x + ',' + y;
                    }).join(' ');
                    return [
                      React.createElement('path', { d: 'M0,36 L' + pts + ' L120,36 Z', fill: v.color, opacity: 0.1 }),
                      React.createElement('polyline', { points: pts, fill: 'none', stroke: v.color, strokeWidth: 1.5 })
                    ];
                  })()
                )
              )
            );
          })
        );
      } else if (activeTab === 'nursing') {
        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
          nursingRecords.map(function(r, i) {
            return React.createElement('div', {
              key: i, style: {
                backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
                borderRadius: 8, padding: 12,
                borderLeft: r.ai ? '3px solid ' + C.ai : '3px solid transparent',
              }
            },
              React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: 4 } },
                React.createElement('span', { style: { fontSize: 12, fontFamily: 'monospace', color: C.textMuted } }, r.time),
                React.createElement('span', {
                  style: { fontSize: 10, padding: '1px 6px', borderRadius: 999,
                    background: r.ai ? 'rgba(124,92,252,0.15)' : 'transparent',
                    color: r.ai ? C.ai : C.textSec }
                }, r.ai ? 'AI辅助' : '手动')
              ),
              React.createElement('div', { style: { fontSize: 13, color: C.text } }, r.type + ' - ' + r.content)
            );
          })
        );
      } else {
        return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
          orders.map(function(o, i) {
            return React.createElement('div', {
              key: i, style: {
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
                borderRadius: 8, padding: '10px 14px',
              }
            },
              React.createElement('span', { style: { fontSize: 13, color: C.text } }, o.name),
              React.createElement('span', {
                style: { fontSize: 11, padding: '2px 8px', borderRadius: 999,
                  background: o.status === '已执行' ? 'rgba(0,201,167,0.15)' : 'rgba(245,158,11,0.15)',
                  color: o.status === '已执行' ? C.primary : C.warning }
              }, o.status)
            );
          })
        );
      }
    }

    return React.createElement('div', null,
      // Header
      React.createElement('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: 16,
          backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
          borderRadius: 10, padding: '14px 18px', marginBottom: 16,
        }
      },
        React.createElement('div', {
          style: {
            width: 48, height: 48, borderRadius: '50%', background: '#2a2d3a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 700, color: C.text, flexShrink: 0,
          }
        }, '李'),
        React.createElement('div', { style: { flex: 1 } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 } },
            React.createElement('span', { style: { fontSize: 16, fontWeight: 700, color: C.text } }, '李明华'),
            React.createElement('span', { style: { fontSize: 13, color: C.textSec } }, '男 68岁'),
            React.createElement('span', {
              style: { display: 'inline-block', padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 600,
                backgroundColor: 'rgba(245,158,11,0.2)', color: C.warning }
            }, '3床'),
            React.createElement('span', {
              style: { marginLeft: 'auto', fontSize: 11, color: C.ai }
            }, '⟐ AI持续关注 - 血糖波动模式检测中')
          ),
          React.createElement('div', { style: { fontSize: 12, color: C.textSec } },
            '诊断：2型糖尿病伴周围神经病变 | 入院：2026-04-25 | 主治：王建国 主任医师'
          )
        )
      ),
      // Tabs
      React.createElement('div', { style: { display: 'flex', gap: 4, marginBottom: 16 } },
        tabs.map(function(t) {
          var active = activeTab === t.key;
          return React.createElement('button', {
            key: t.key, onClick: function() { setActiveTab(t.key); },
            style: {
              padding: '8px 16px', borderRadius: 8, border: 'none',
              background: active ? C.bgElevated : 'transparent',
              color: active ? C.text : C.textSec,
              fontSize: 13, fontWeight: active ? 600 : 400,
              cursor: 'pointer',
              borderBottom: active ? '2px solid ' + C.primary : '2px solid transparent',
            }
          }, t.label);
        })
      ),
      // Tab content
      renderTab()
    );
  }

  Object.assign(window, { PatientDetailPage: PatientDetailPage });
})();
