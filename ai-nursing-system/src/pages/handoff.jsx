// AI Nursing System: Handoff Page
(function(){
  var C = {
    bg: '#0f1117', bgElevated: '#1a1d27', border: '#2a2d3a',
    text: '#e8e8ec', textSec: '#9ca3af', textMuted: '#6b7280',
    primary: '#00C9A7', danger: '#ef4444', warning: '#f59e0b', ai: '#7c5cfc',
  };

  var priorityPatients = [
    { bed: '3', name: '李明华', note: '血糖波动，建议复查', done: '今日完成：入院评估、血糖监测×2、足部护理', pending: '待完成：明日晨间血糖复查、医生查房后跟进', color: C.danger },
    { bed: '7', name: '王秀芳', note: '术后第2天，恢复良好', done: '今日完成：静脉输液×2、伤口换药、疼痛评估', pending: '待完成：16:00头孢输液、20:00伤口观察', color: C.warning },
    { bed: '12', name: '陈志强', note: '明日8:00腹腔镜胆囊切除术', done: '术前准备已完成，禁食已告知', pending: '', color: C.warning },
  ];

  var stablePatients = [
    { bed: '5', name: '赵美英', note: '常规护理，无特殊情况' },
    { bed: '15', name: '刘建国', note: '常规护理，无特殊情况' },
    { bed: '18', name: '孙丽娟', note: '明日出院，出院指导已完成' },
  ];

  var pendingOrders = [
    { time: '16:00', text: '7床 头孢呋辛 2g IV' },
    { time: '17:00', text: '3床 胰岛素 10U SC' },
    { time: '20:00', text: '7床 伤口观察记录' },
  ];

  function HandoffPage() {
    var confirmed = React.useState(false);
    var isConfirmed = confirmed[0]; var setConfirmed = confirmed[1];

    return React.createElement('div', { style: { height: '100%' } },
      // Header
      React.createElement('div', {
        style: {
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
          borderRadius: 10, padding: '14px 18px', marginBottom: 20,
        }
      },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 16 } },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            React.createElement('div', {
              style: { width: 32, height: 32, borderRadius: '50%', background: '#2a2d3a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: C.text }
            }, '张'),
            React.createElement('div', { style: { fontSize: 13, color: C.text } }, '张晓明 RN')
          ),
          React.createElement('span', { style: { color: C.textMuted, fontSize: 18 } }, '→'),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            React.createElement('div', {
              style: { width: 32, height: 32, borderRadius: '50%', background: '#2a2d3a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: C.text }
            }, '李'),
            React.createElement('div', { style: { fontSize: 13, color: C.text } }, '李婷婷 RN')
          ),
          React.createElement('div', { style: { marginLeft: 12, fontSize: 12, color: C.textSec } },
            '白班 08:00-16:00 → 小夜班 16:00-00:00'
          )
        ),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          React.createElement('span', { style: { fontSize: 11, color: C.textMuted } }, '2026-04-30'),
          React.createElement('span', {
            style: { display: 'inline-block', padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600, backgroundColor: 'rgba(124,92,252,0.2)', color: C.ai }
          }, 'AI已生成交班报告')
        )
      ),

      // Main 3-column layout
      React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '25% 50% 25%', gap: 20, height: 'calc(100% - 80px)' } },
        // Left - Overview
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, overflow: 'auto' } },
          React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 4 } }, '患者概况'),
          [
            { label: '负责患者', value: '6人', color: C.text },
            { label: '今日新入院', value: '1人', color: C.primary },
            { label: '今日出院', value: '0人', color: C.textSec },
            { label: '危重患者', value: '1人', color: C.danger },
            { label: '待手术', value: '1人', color: C.warning },
          ].map(function(s, i) {
            return React.createElement('div', {
              key: i,
              style: {
                backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
                borderRadius: 8, padding: '12px 14px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }
            },
              React.createElement('span', { style: { fontSize: 12, color: C.textSec } }, s.label),
              React.createElement('span', { style: { fontSize: 18, fontWeight: 700, color: s.color } }, s.value)
            );
          })
        ),

        // Middle - AI Handoff Summary
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', overflow: 'auto', gap: 16 } },
          React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', gap: 8 } },
            React.createElement('span', { style: { color: C.ai, fontSize: 16 } }, '⟐'),
            'AI 交班摘要'
          ),
          // Priority patients
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
            React.createElement('div', { style: { fontSize: 12, color: C.danger, fontWeight: 600 } }, '● 需重点关注'),
            priorityPatients.filter(function(p) { return p.color === C.danger; }).map(function(p, i) {
              return React.createElement('div', {
                key: i, style: {
                  backgroundColor: C.bgElevated, border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: 8, padding: 12,
                }
              },
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 } },
                  React.createElement('span', { style: { fontSize: 15, fontWeight: 700, color: C.danger } }, p.bed + '床'),
                  React.createElement('span', { style: { fontSize: 14, fontWeight: 600 } }, p.name),
                  React.createElement('span', { style: { fontSize: 12, color: C.textSec, marginLeft: 'auto' } }, p.note)
                ),
                p.done ? React.createElement('div', { style: { fontSize: 11, color: C.textMuted, lineHeight: 1.5 } }, p.done) : null,
                p.pending ? React.createElement('div', { style: { fontSize: 11, color: C.warning, marginTop: 4, lineHeight: 1.5 } }, p.pending) : null
              );
            })
          ),
          // Follow-up patients
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
            React.createElement('div', { style: { fontSize: 12, color: C.warning, fontWeight: 600 } }, '● 需要跟进'),
            priorityPatients.filter(function(p) { return p.color === C.warning; }).map(function(p, i) {
              return React.createElement('div', {
                key: i, style: {
                  backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
                  borderRadius: 8, padding: 12,
                }
              },
                React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 } },
                  React.createElement('span', { style: { fontSize: 14, fontWeight: 700, color: C.warning } }, p.bed + '床'),
                  React.createElement('span', { style: { fontSize: 13, fontWeight: 600 } }, p.name),
                  React.createElement('span', { style: { fontSize: 11, color: C.textSec, marginLeft: 'auto' } }, p.note)
                ),
                p.done ? React.createElement('div', { style: { fontSize: 11, color: C.textMuted, lineHeight: 1.5 } }, p.done) : null,
                p.pending ? React.createElement('div', { style: { fontSize: 11, color: C.warning, marginTop: 4, lineHeight: 1.5 } }, p.pending) : null
              );
            })
          ),
          // Stable patients
          React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
            React.createElement('div', { style: { fontSize: 12, color: C.primary, fontWeight: 600 } }, '● 病情稳定'),
            stablePatients.map(function(p, i) {
              return React.createElement('div', {
                key: i, style: {
                  display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0',
                  fontSize: 13, color: C.textSec,
                }
              },
                React.createElement('span', { style: { color: C.textMuted, fontFamily: 'monospace', fontSize: 12, minWidth: 36 } }, p.bed + '床'),
                React.createElement('span', { style: { fontWeight: 500 } }, p.name),
                React.createElement('span', { style: { marginLeft: 8 } }, p.note)
              );
            })
          )
        ),

        // Right - Pending orders
        React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14, overflow: 'auto' } },
          React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: C.text } }, '待执行医嘱'),
          pendingOrders.map(function(o, i) {
            return React.createElement('div', {
              key: i, style: {
                display: 'flex', gap: 10, alignItems: 'flex-start',
                backgroundColor: C.bgElevated, border: '1px solid ' + C.border,
                borderRadius: 8, padding: '10px 12px',
              }
            },
              React.createElement('span', { style: { fontSize: 12, fontFamily: 'monospace', color: C.ai, minWidth: 40 } }, o.time),
              React.createElement('span', { style: { fontSize: 13, color: C.text } }, o.text)
            );
          }),

          // Equipment check
          React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: C.text, marginTop: 8 } }, '设备/物品交接'),
          ['血糖仪已校准', '输液泵×2 运行正常', '急救车已检查'].map(function(item, i) {
            return React.createElement('div', {
              key: i, style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: C.textSec, padding: '4px 0' }
            },
              React.createElement('span', { style: { color: C.primary, fontSize: 14 } }, '✓'),
              item
            );
          }),

          // AI note
          React.createElement('div', {
            style: {
              backgroundColor: 'rgba(124,92,252,0.06)', border: '1px solid rgba(124,92,252,0.2)',
              borderRadius: 8, padding: 12, marginTop: 'auto',
            }
          },
            React.createElement('div', { style: { fontSize: 11, color: C.ai, fontWeight: 600, marginBottom: 4 } }, 'AI 备注'),
            React.createElement('div', { style: { fontSize: 11, color: C.textSec, lineHeight: 1.6 } },
              '本班所有护理记录已完成AI辅助生成，共12条记录，平均记录时间2.1分钟/条。3床患者的AI风险评分已更新为中风险。'
            )
          ),

          // Confirm button
          isConfirmed ?
          React.createElement('div', {
            style: {
              backgroundColor: 'rgba(0,201,167,0.1)', border: '1px solid ' + C.primary,
              borderRadius: 8, padding: 14, textAlign: 'center',
            }
          },
            React.createElement('div', { style: { fontSize: 14, fontWeight: 600, color: C.primary } }, '✓ 交接已确认'),
            React.createElement('div', { style: { fontSize: 11, color: C.textMuted, marginTop: 4 } }, '2026-04-30 16:02')
          ) :
          React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 'auto' } },
            React.createElement('button', {
              onClick: function() { setConfirmed(true); },
              style: {
                flex: 1, padding: '10px 16px', borderRadius: 8, border: 'none',
                backgroundColor: C.primary, color: '#fff', fontSize: 13, fontWeight: 600,
                cursor: 'pointer',
              }
            }, '确认交接'),
            React.createElement('button', {
              style: {
                padding: '10px 16px', borderRadius: 8, border: '1px solid ' + C.border,
                backgroundColor: 'transparent', color: C.textSec, fontSize: 13, cursor: 'pointer',
              }
            }, '补充说明')
          )
        )
      )
    );
  }

  Object.assign(window, { HandoffPage: HandoffPage });
})();
