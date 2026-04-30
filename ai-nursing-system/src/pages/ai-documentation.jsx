// AI Nursing System: AI Documentation Page
(function(){
  var C = {
    bg: '#0f1117', bgElevated: '#1a1d27', border: '#2a2d3a', bgHover: '#252836',
    text: '#e8e8ec', textSec: '#9ca3af', textMuted: '#6b7280',
    primary: '#00C9A7', danger: '#ef4444', warning: '#f59e0b', ai: '#7c5cfc',
  };

  var draftContent = '护理评估 - 2026-04-30 10:15\n\n\u3010生命体征\u3011\n患者今日晨间生命体征测量完成：T 36.8\u00b0C, HR 78bpm, BP 142/88mmHg, SpO2 97%\n空腹血糖 8.2mmol/L，较昨日（7.9）上升0.3mmol/L\n\n\u3010主诉\u3011\n患者主诉双足麻木感持续存在，夜间偶有刺痛感，影响睡眠\n\n\u3010护理措施\u3011\n1. 已协助晨间护理，保持皮肤清洁干燥\n2. 足部检查无红肿破溃，已涂抹润肤霜\n3. 已将患者主诉报告王建国医生，待处理\n\n\u3010健康教育\u3011\n已对患者进行糖尿病足部护理指导，强调每日自查足部';

  var historyData = [
    { time: '今天 08:00', type: '入院评估', method: 'AI辅助' },
    { time: '昨天 16:00', type: '日常护理', method: 'AI辅助' },
    { time: '昨天 08:30', type: '血糖监测', method: '手动' },
  ];

  function AIDocumentationPage() {
    var patientState = React.useState('3床 李明华');
    var patient = patientState[0]; var setPatient = patientState[1];
    var typeState = React.useState('日常护理');
    var recordType = typeState[0]; var setRecordType = typeState[1];
    var textState = React.useState('');
    var text = textState[0]; var setText = textState[1];
    var recState = React.useState(false);
    var recording = recState[0]; var setRecording = recState[1];
    var draftState = React.useState(draftContent);
    var draft = draftState[0]; var setDraft = draftState[1];
    var draftStatusState = React.useState('待修改');
    var draftStatus = draftStatusState[0]; var setDraftStatus = draftStatusState[1];

    var recordTypes = ['入院评估', '日常护理', '特殊护理', '出院评估'];

    return React.createElement('div', {
      style: { display: 'grid', gridTemplateColumns: '60% 40%', gap: 20, height: '100%' }
    },
      // Left column
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16, overflow: 'auto' } },
        // Patient selector + record type
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' } },
          React.createElement('span', { style: { fontSize: 12, color: C.textSec } }, '患者:'),
          React.createElement('select', {
            value: patient, onChange: function(e) { setPatient(e.target.value); },
            style: { padding: '6px 10px', borderRadius: 6, border: '1px solid ' + C.border, background: C.bgElevated, color: C.text, fontSize: 13, outline: 'none' }
          },
            React.createElement('option', null, '3床 李明华'),
            React.createElement('option', null, '7床 王秀芳'),
            React.createElement('option', null, '12床 陈志强')
          ),
          React.createElement('div', { style: { display: 'flex', gap: 6, marginLeft: 12 } },
            recordTypes.map(function(rt) {
              var active = recordType === rt;
              return React.createElement('button', {
                key: rt, onClick: function() { setRecordType(rt); },
                style: {
                  padding: '5px 10px', borderRadius: 6, border: '1px solid ' + (active ? C.ai : C.border),
                  background: active ? 'rgba(124,92,252,0.15)' : 'transparent',
                  color: active ? C.ai : C.textSec, fontSize: 12, cursor: 'pointer', fontWeight: active ? 600 : 400,
                }
              }, rt);
            })
          )
        ),

        // Input area
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 8 } }, '记录输入'),
          React.createElement('textarea', {
            value: text, onChange: function(e) { setText(e.target.value); },
            placeholder: '输入护理记录内容，或点击下方麦克风使用语音录入...',
            style: {
              width: '100%', minHeight: 100, resize: 'vertical', padding: 10, borderRadius: 8,
              border: '1px solid ' + C.border, background: '#11161f', color: C.text,
              outline: 'none', fontSize: 13, fontFamily: 'inherit', lineHeight: 1.6,
            }
          }),
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 } },
            React.createElement('button', {
              onClick: function() { setRecording(!recording); },
              style: {
                width: 48, height: 48, borderRadius: '50%', border: '2px solid ' + (recording ? C.ai : C.border),
                background: recording ? 'rgba(124,92,252,0.2)' : C.bgElevated,
                color: recording ? C.ai : C.textSec, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }
            },
              React.createElement('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' },
                React.createElement('rect', { x: 9, y: 1, width: 6, height: 14, rx: 3 }),
                React.createElement('path', { d: 'M5 10a7 7 0 0 0 14 0' }),
                React.createElement('line', { x1: 12, y1: 18, x2: 12, y2: 23 }),
                React.createElement('line', { x1: 8, y1: 23, x2: 16, y2: 23 })
              )
            ),
            recording ? React.createElement('div', { style: { display: 'flex', alignItems: 'flex-end', gap: 3, height: 32 } },
              [0,1,2,3,4].map(function(i) {
                return React.createElement('span', {
                  key: i,
                  style: {
                    display: 'inline-block', width: 4, borderRadius: 2,
                    background: C.ai, transformOrigin: 'bottom',
                    animation: 'aiWave 0.8s infinite ease-in-out',
                    animationDelay: (i * 0.1) + 's',
                    height: (12 + i * 6) + 'px',
                  }
                });
              })
            ) : React.createElement('span', { style: { fontSize: 12, color: C.textMuted } }, '点击开始语音录入')
          )
        ),

        // AI Draft
        React.createElement('div', {
          style: {
            border: '1.5px solid rgba(124,92,252,0.4)', borderRadius: 10, padding: 14,
            background: 'rgba(124,92,252,0.05)',
          }
        },
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 } },
            React.createElement('span', { style: { color: C.ai, fontSize: 14 } }, '⟐'),
            React.createElement('span', { style: { fontSize: 13, fontWeight: 600, color: C.ai } }, 'AI 智能草稿'),
            React.createElement('span', { style: { marginLeft: 'auto', fontSize: 11, color: C.textMuted } }, '自动生成，可编辑')
          ),
          React.createElement('pre', {
            style: {
              whiteSpace: 'pre-wrap', background: 'rgba(124,92,252,0.06)',
              padding: 12, borderRadius: 8, color: C.text, border: '1px solid rgba(124,92,252,0.15)',
              fontSize: 13, lineHeight: 1.6, fontFamily: 'inherit', margin: 0,
            }
          }, draft),
          React.createElement('div', { style: { display: 'flex', gap: 8, marginTop: 12, alignItems: 'center' } },
            React.createElement('button', {
              onClick: function() { setDraftStatus('已确认'); },
              style: { padding: '7px 14px', borderRadius: 6, border: 'none', backgroundColor: C.ai, color: '#fff', fontSize: 12, cursor: 'pointer', fontWeight: 500 }
            }, '确认提交'),
            React.createElement('button', {
              onClick: function() { setDraftStatus('待修改'); },
              style: { padding: '7px 14px', borderRadius: 6, border: '1px solid ' + C.border, backgroundColor: 'transparent', color: C.textSec, fontSize: 12, cursor: 'pointer' }
            }, '编辑修改'),
            React.createElement('button', {
              onClick: function() { setDraft(draftContent); setDraftStatus('待修改'); },
              style: { padding: '7px 14px', borderRadius: 6, border: '1px solid ' + C.border, backgroundColor: 'transparent', color: C.textSec, fontSize: 12, cursor: 'pointer' }
            }, '重新生成'),
            React.createElement('span', {
              style: { marginLeft: 'auto', fontSize: 11, color: draftStatus === '已确认' ? C.primary : C.warning }
            }, draftStatus)
          )
        ),

        // History
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 12, color: C.textSec, marginBottom: 10 } }, '提交历史'),
          historyData.map(function(h, i) {
            return React.createElement('div', {
              key: i, style: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < historyData.length - 1 ? '1px solid ' + C.border : 'none', fontSize: 13 }
            },
              React.createElement('span', { style: { color: C.textMuted, fontFamily: 'monospace', fontSize: 12 } }, h.time),
              React.createElement('span', { style: { flex: 1, marginLeft: 12 } }, h.type),
              React.createElement('span', {
                style: {
                  fontSize: 11, padding: '2px 8px', borderRadius: 999,
                  background: h.method === 'AI辅助' ? 'rgba(124,92,252,0.15)' : 'transparent',
                  color: h.method === 'AI辅助' ? C.ai : C.textSec,
                }
              }, h.method)
            );
          })
        )
      ),

      // Right column - AI Panel
      React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 14, overflow: 'auto' } },
        // Insights
        React.createElement('div', {
          style: {
            border: '1px solid rgba(124,92,252,0.3)', borderRadius: 10, padding: 14,
            background: 'linear-gradient(135deg, rgba(124,92,252,0.08), rgba(124,92,252,0.02))',
          }
        },
          React.createElement('div', { style: { fontSize: 13, fontWeight: 600, color: C.ai, marginBottom: 10 } }, '智能洞察'),
          [
            '检测到血糖连续2日上升，建议关注',
            '患者睡眠问题与足部症状相关',
            '糖尿病足风险评分：中风险（较入院时提升）',
          ].map(function(insight, i) {
            return React.createElement('div', {
              key: i, style: { fontSize: 12, color: C.text, padding: '6px 0', display: 'flex', gap: 8, alignItems: 'flex-start', lineHeight: 1.5 }
            },
              React.createElement('span', { style: { color: C.ai, flexShrink: 0 } }, '⚡'),
              React.createElement('span', null, insight)
            );
          })
        ),

        // Recommendations
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 10 } }, '推荐护理措施'),
          [
            '增加足部血运评估频次',
            '夜间加强巡视',
            '联系营养师调整饮食方案',
          ].map(function(rec, i) {
            return React.createElement('div', {
              key: i, style: { fontSize: 12, color: C.text, padding: '6px 0 6px 16', position: 'relative', lineHeight: 1.5 }
            },
              React.createElement('span', {
                style: { position: 'absolute', left: 0, top: 11, width: 6, height: 6, borderRadius: '50%', background: C.primary }
              }),
              rec
            );
          })
        ),

        // Voice history
        React.createElement('div', {
          style: { backgroundColor: C.bgElevated, border: '1px solid ' + C.border, borderRadius: 10, padding: 14 }
        },
          React.createElement('div', { style: { fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 10 } }, '语音记录历史'),
          [
            { label: '最近录入', acc: '95%' },
            { label: '平均准确率', acc: '92%' },
            { label: '今日录入次数', acc: '4次' },
          ].map(function(s, i) {
            return React.createElement('div', {
              key: i, style: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 2 ? '1px solid ' + C.border : 'none' }
            },
              React.createElement('span', { style: { fontSize: 12, color: C.textSec } }, s.label),
              React.createElement('span', { style: { fontSize: 12, color: C.primary, fontWeight: 600 } }, s.acc)
            );
          })
        )
      )
    );
  }

  Object.assign(window, { AIDocumentationPage: AIDocumentationPage });
})();
