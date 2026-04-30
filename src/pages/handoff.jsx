import React, { useState } from 'react';
// The HandoffPage implements a nurse shift handoff UI in a dark theme.
// The file exposes HandoffPage and handoffStyles on window for integration.

const handoffStyles = {
  page: {
    backgroundColor: '#0b1020',
    color: '#e5e7eb',
    minHeight: '100vh',
    padding: '20px',
    fontFamily: '"Inter", ui-sans-serif, system-ui, -apple-system',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 18px',
    borderRadius: '12px',
    background: '#14172a',
    border: '1px solid rgba(255,255,255,.05)',
  },
  headerLeft: { display: 'flex', gap: '16px', alignItems: 'center' },
  headerTitle: { fontSize: '14px', color: '#cbd5e1', fontWeight: 600, letterSpacing: '0.4px' },
  badgePurple: { backgroundColor: '#7c3aed', color: '#fff', padding: '6px 12px', borderRadius: '999px', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '8px' },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr 1fr',
    gap: '16px',
    paddingTop: '18px',
  },
  columnCard: {
    background: '#121428',
    borderRadius: '12px',
    padding: '14px',
    boxShadow: '0 4px 16px rgba(0,0,0,.25)',
  },
  cardTitle: { fontSize: '13px', color: '#93a3b7', marginBottom: '8px' },
  statRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '10px', background: '#1b1f38', marginBottom: '10px' },
  statValue: { fontSize: '22px', fontWeight: 700, color: '#fff' },
  // Card for individual numbers in left column
  cardNumber: {
    background: '#1b1f38',
    borderRadius: '12px',
    padding: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid rgba(255,255,255,.05)',
  },
  numberLabel: { fontSize: '13px', color: '#cbd5e1' },
  numberValue: { fontSize: '22px', fontWeight: 700, color: '#fff' },
  // status colors
  red: { color: '#f87171' },
  amber: { color: '#f59e0b' },
  green: { color: '#34d399' },
  inlineDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    display: 'inline-block',
    marginRight: '6px',
    verticalAlign: 'middle',
  },
  leftSectionGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' },
  leftCard: { padding: '10px', borderRadius: '10px', background: '#1b1f38' },
  leftCardTitle: { fontSize: '12px', color: '#cbd5e1' },
  leftCardValue: { fontSize: '20px', fontWeight: 700, color: '#fff' },
  leftDivider: { height: '1px', background: 'rgba(255,255,255,.05)', margin: '6px 0' },
  centerItem: { marginBottom: '12px', padding: '8px 12px', borderRadius: '8px', background: '#191c37' },
  groupTitle: { fontWeight: 700, fontSize: '14px', margin: '4px 0' },
  groupContent: { fontSize: '12px', color: '#cbd5e1' },
  listItem: { padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,.06)' },
  rightCol: { paddingTop: '4px' },
  subSection: { marginTop: '12px', padding: '8px 12px', borderRadius: '8px', background: '#1a1f3a' },
  subTitle: { fontSize: '13px', fontWeight: 700, marginBottom: '6px', color: '#e5e7eb' },
  subList: { margin: 0, paddingLeft: '18px', color: '#e5e7eb' },
  badgeDone: { color: '#10b981' },
  actionsRow: { display: 'flex', gap: '12px', alignItems: 'center', marginTop: '14px' },
  confirmButton: {
    background: '#16a34a',
    color: '#fff',
    padding: '14px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  secondaryButton: {
    background: '#1f2544',
    color: '#e5e7eb',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,.08)',
    fontSize: '14px',
    cursor: 'pointer',
  },
  pdfButton: {
    background: '#334155',
    color: '#e2e8f0',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,.08)',
    cursor: 'pointer',
  },
};

function HandoffPage() {
  const [confirmed, setConfirmed] = useState(false);
  const [completeTime, setCompleteTime] = useState(null);

  const handleConfirm = () => {
    if (confirmed) return;
    const now = new Date();
    setConfirmed(true);
    setCompleteTime(now);
  };

  const formatTimestamp = (d) => {
    if (!d) return '';
    return d.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const RedDot = () => <span style={{ ...handoffStyles.inlineDot, backgroundColor: '#f87171' }} />;
  const AmberDot = () => <span style={{ ...handoffStyles.inlineDot, backgroundColor: '#f59e0b' }} />;
  const GreenDot = () => <span style={{ ...handoffStyles.inlineDot, backgroundColor: '#34d399' }} />;

  // Render
  return (
    <div style={handoffStyles.page}>
      <style>{`
        @keyframes handoffPulse {
          0% { box-shadow: 0 0 0 0 rgba(52,211,153,.7); }
          70% { box-shadow: 0 0 0 12px rgba(52,211,153,0); }
          100% { box-shadow: 0 0 0 0 rgba(52,211,153,.7); }
        }
      `}</style>
      <div style={handoffStyles.header} aria-label="handoff-header">
        <div style={handoffStyles.headerLeft}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#7dd3fc' }} aria-hidden />
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div>
              <div style={handoffStyles.headerTitle}>交接班信息</div>
              <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 4 }}>
                交班护士：张晓明 RN → 接班护士：李婷婷 RN
              </div>
            </div>
            <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,.08)' }} />
            <div>
              <div style={handoffStyles.headerTitle}>班次</div>
              <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 4 }}>
                白班 08:00-16:00 → 小夜班 16:00-00:00
              </div>
            </div>
            <div>
              <div style={handoffStyles.headerTitle}>日期</div>
              <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 4 }}>2026-04-30</div>
            </div>
          </div>
        </div>
        <div style={handoffStyles.badgePurple} aria-label="ai-report-badge">
          AI已生成交班报告
        </div>
      </div>

      <div style={handoffStyles.layout}>
        {/* Left Column: 患者概况 */}
        <section style={handoffStyles.columnCard} aria-label="patients-overview">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ fontSize: 14, color: '#e2e8f0' }}>患者概况</strong>
          </div>
          <div style={handoffStyles.leftSectionGrid}>
            {[
              { label: '负责患者总数', value: 6 },
              { label: '今日新入院', value: 1 },
              { label: '今日出院', value: 0 },
              { label: '危重患者', value: 1, status: 'red' },
              { label: '待手术', value: 1 },
            ].map((it, idx) => (
              <div key={idx} style={handoffStyles.cardNumber}>
                <div style={handoffStyles.numberLabel}>{it.label}</div>
                <div style={handoffStyles.numberValue}>{it.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Center Column: AI 交班摘要 */}
        <section style={handoffStyles.columnCard} aria-label="ai-hand-off-summary">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontSize: 14, color: '#e2e8f0', fontWeight: 700 }}>AI 交班摘要</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={handoffStyles.centerItem}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <GreenDot />
                <span style={{ fontWeight: 700, color: '#e5e7eb' }}>病情稳定</span>
              </div>
              <div style={{ paddingLeft: 18, paddingTop: 4 }}>
                <div style={handoffStyles.listItem}>
                  5床 赵美英 - 常规护理，无特殊情况
                  <div style={handoffStyles.sectionSubtitle}>本日完成：常规护理、无其他事项</div>
                  <div style={handoffStyles.sectionSubtitle}>待完成：无</div>
                </div>
                <div style={handoffStyles.listItem}>
                  15床 刘建国 - 常规护理，无特殊情况
                  <div style={handoffStyles.sectionSubtitle}>本日完成：常规护理、无其他事项</div>
                  <div style={handoffStyles.sectionSubtitle}>待完成：无</div>
                </div>
                <div style={handoffStyles.listItem}>
                  18床 孙丽娟 - 明日出院，出院指导已完成
                  <div style={handoffStyles.sectionSubtitle}>本日完成：出院准备、出院教育</div>
                  <div style={handoffStyles.sectionSubtitle}>待完成：出院当天随访安排</div>
                </div>
              </div>
            </div>
            <div style={handoffStyles.centerItem}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <AmberDot />
                <span style={{ fontWeight: 700, color: '#e5e7eb' }}>需要跟进</span>
              </div>
              <div style={{ paddingLeft: 18, paddingTop: 4 }}>
                <div style={handoffStyles.listItem}>
                  7床 王秀芳 - 术后第2天，恢复良好
                  <div style={handoffStyles.sectionSubtitle}>本日完成：静脉输液×2、伤口换药、疼痛评估</div>
                  <div style={handoffStyles.sectionSubtitle}>待完成：16:00 头孢输液、20:00 伤口观察</div>
                </div>
                <div style={handoffStyles.listItem}>
                  12床 陈志强 - 明日8:00 腹腔镜胆囊切除术
                  <div style={handoffStyles.sectionSubtitle}>术前准备已完成，禁食已告知</div>
                  <div style={handoffStyles.sectionSubtitle}>待完成：手术后回访/记录</div>
                </div>
              </div>
            </div>
            <div style={handoffStyles.centerItem}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <RedDot />
                <span style={{ fontWeight: 700, color: '#e5e7eb' }}>需重点关注</span>
              </div>
              <div style={{ paddingLeft: 18, paddingTop: 4 }}>
                <div style={handoffStyles.listItem}>
                  3床 李明华 - 血糖波动，建议复查
                  <div style={handoffStyles.sectionSubtitle}>本日完成：入院评估、血糖监测×2、足部护理</div>
                  <div style={handoffStyles.sectionSubtitle}>待完成：明日晨间血糖复查、医生查房后跟进</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: 未完成事项 & 待执行医嘱 */}
        <section style={handoffStyles.columnCard} aria-label="pending-orders">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 14, color: '#e2e8f0' }}>未完成事项 & 待执行医嘱</strong>
          </div>
          <div style={{ marginTop: 8 }}>
            <div style={handoffStyles.subSection}>
              <div style={handoffStyles.subTitle}>待执行医嘱：</div>
              <ul style={handoffStyles.subList}>
                <li>16:00 7床 头孢呋辛 2g IV</li>
                <li>17:00 3床 胰岛素 10U SC</li>
                <li>20:00 7床 伤口观察记录</li>
              </ul>
            </div>
            <div style={handoffStyles.subSection}>
              <div style={handoffStyles.subTitle}>设备/物品交接：</div>
              <ul style={handoffStyles.subList}>
                <li>3床 血糖仪已校准 ✅</li>
                <li>输液泵×2 运行正常 ✅</li>
                <li>急救车已检查 ✅</li>
              </ul>
            </div>
            <div style={handoffStyles.subSection}>
              <div style={handoffStyles.subTitle}>AI备注：</div>
              <div style={{ fontSize: '12px', color: '#cbd5e1', whiteSpace: 'pre-wrap' }}>
                「本班所有护理记录已完成AI辅助生成， 共12条记录，平均记录时间2.1分钟/条。3床患者的AI风险评分已更新为中风险。」
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, paddingBottom: 4 }}>
        <div style={handoffStyles.actionsRow}>
          <button onClick={handleConfirm} style={handoffStyles.confirmButton} aria-label="confirm-handoff">确认交接</button>
          <button style={handoffStyles.secondaryButton} aria-label="add-notes">补充说明</button>
          <button style={handoffStyles.pdfButton} aria-label="export-pdf">导出PDF</button>
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8' }}>
          {confirmed && (
            <span style={{ color: '#34d399', fontWeight: 700 }}>
              交接完成于 {completeTime ? formatTimestamp(completeTime) : '刚刚'}
            </span>
          )}
        </div>
      </div>
      {confirmed && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: 'none',
            border: '4px solid #10b981',
            borderRadius: 0,
            boxSizing: 'border-box',
            animation: 'handoffPulse 2s infinite',
            zIndex: 9999,
            mixBlendMode: 'normal',
          }}
          aria-hidden
        />
      )}
    </div>
  );
}

export default HandoffPage;

// Expose a single named export for window augmentation
if (typeof window !== 'undefined') {
  Object.assign(window, { HandoffPage, handoffStyles });
}
