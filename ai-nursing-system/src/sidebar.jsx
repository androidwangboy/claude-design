// AI Nursing System: Sidebar Component
(function(){
  var C = {
    bg: '#1a1d27',
    border: '#2a2d3a',
    text: '#e8e8ec',
    textMuted: '#9ca3af',
    textActive: '#ffffff',
    hover: '#252836',
    active: '#232731',
    primary: '#00C9A7',
    activeBorder: '#00C9A7',
  };

  function getInitials(name) {
    if (!name) return '?';
    return name.trim().charAt(0).toUpperCase();
  }

  function NurseProfile() {
    var name = '张晓明';
    var role = 'RN';
    var shift = '白班 08:00-16:00';
    var initials = getInitials(name);
    
    return React.createElement('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 8px', marginTop: 'auto',
        borderTop: '1px solid ' + C.border,
      }
    },
      React.createElement('div', {
        style: {
          width: 36, height: 36, borderRadius: '50%',
          backgroundColor: '#2a2d3a', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 14, flexShrink: 0,
        }
      }, initials),
      React.createElement('div', { style: { minWidth: 0 } },
        React.createElement('div', {
          style: { fontSize: 13, fontWeight: 600, color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }
        }, name + ' ' + role),
        React.createElement('div', {
          style: { fontSize: 11, color: C.textMuted, marginTop: 2 }
        }, shift)
      )
    );
  }

  function Sidebar({ currentPage, onNavigate }) {
    var items = [
      { key: 'dashboard', label: '工作台', icon: '◈' },
      { key: 'patients', label: '患者列表', icon: '◇' },
      { key: 'documentation', label: '护理记录', icon: '▣' },
      { key: 'ai-assist', label: 'AI 辅助', icon: '⟐' },
      { key: 'handoff', label: '交接班', icon: '⟳' },
      { key: 'settings', label: '设置', icon: '⚙' },
    ];

    return React.createElement('aside', {
      style: {
        width: 220, minWidth: 220, background: C.bg,
        borderRight: '1px solid ' + C.border,
        display: 'flex', flexDirection: 'column',
        height: '100vh', boxSizing: 'border-box',
      }
    },
      // Logo
      React.createElement('div', {
        style: {
          padding: '20px 16px 16px', display: 'flex', alignItems: 'center', gap: 10,
        }
      },
        React.createElement('div', {
          style: {
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, ' + C.primary + ', ' + '#00a88a)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 800, color: '#fff', flexShrink: 0,
          }
        }, 'AI'),
        React.createElement('div', {
          style: { fontSize: 15, fontWeight: 700, color: C.textActive, letterSpacing: '-0.01em' }
        }, '护理文书')
      ),
      // Nav items
      React.createElement('nav', { style: { flex: 1, padding: '0 8px' } },
        items.map(function(it) {
          var active = currentPage === it.key;
          var isAI = it.key === 'ai-assist';
          return React.createElement('div', {
            key: it.key,
            onClick: function() { onNavigate && onNavigate(it.key); },
            style: {
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', margin: '2px 0',
              borderRadius: 8, cursor: 'pointer',
              background: active ? C.active : 'transparent',
              color: active ? C.textActive : C.textMuted,
              fontWeight: active ? 600 : 500,
              fontSize: 14,
              borderLeft: active ? '3px solid ' + C.activeBorder : '3px solid transparent',
              transition: 'all .15s ease',
            }
          },
            React.createElement('span', {
              style: {
                width: 20, textAlign: 'center', fontSize: 16, flexShrink: 0,
                color: isAI && !active ? C.primary : (active ? C.textActive : C.textMuted),
              }
            }, it.icon),
            React.createElement('span', null, it.label),
            isAI ? React.createElement('span', {
              style: {
                marginLeft: 'auto', fontSize: 10, padding: '1px 6px',
                borderRadius: 999, background: 'rgba(0,201,167,0.15)',
                color: C.primary, fontWeight: 600,
              }
            }, 'NEW') : null
          );
        })
      ),
      // Nurse profile
      NurseProfile()
    );
  }

  Object.assign(window, { Sidebar: Sidebar });
})();
