// AI Nursing System: App Entry Point
(function(){
  var C = {
    bg: '#0f1117', surface: '#1a1d27', border: '#2a2d3a',
    text: '#e8e8ec', textMuted: '#9ca3af', primary: '#00C9A7', ai: '#7c5cfc',
  };

  function HeaderBar(props) {
    var title = props.title;
    var h = React.useState(new Date());
    var now = h[0];
    var setNow = h[1];
    React.useEffect(function() {
      var t = setInterval(function() { setNow(new Date()); }, 1000);
      return function() { clearInterval(t); };
    }, []);
    var timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return React.createElement('header', {
      style: {
        height: 56, display: 'flex', alignItems: 'center', padding: '0 20px',
        background: C.surface, borderBottom: '1px solid ' + C.border, flexShrink: 0,
      }
    },
      React.createElement('div', { style: { fontSize: 15, fontWeight: 600, color: '#fff', minWidth: 100 } }, title),
      React.createElement('div', { style: { flex: 1, display: 'flex', justifyContent: 'center' } },
        React.createElement('input', {
          placeholder: '搜索患者、医嘱...',
          style: {
            width: '50%', maxWidth: 480, height: 32, borderRadius: 6,
            border: '1px solid ' + C.border, background: '#11161f',
            color: '#fff', padding: '0 12px', outline: 'none', fontSize: 13,
          }
        })
      ),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 16 } },
        React.createElement('div', { style: { position: 'relative', width: 20, height: 20 } },
          React.createElement('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none' },
            React.createElement('path', { d: 'M12 3a5 5 0 0 0-5 5v5l-2 2v1h14v-1l-2-2V8a5 5 0 0 0-5-5Z', fill: C.textMuted })
          ),
          React.createElement('span', {
            style: {
              position: 'absolute', top: -4, right: -4, width: 14, height: 14,
              borderRadius: '50%', background: '#ef4444', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 9, fontWeight: 700, border: '2px solid ' + C.bg,
            }
          }, '3')
        ),
        React.createElement('div', { style: { color: '#fff', fontSize: 13, fontFamily: 'monospace' } }, timeStr)
      )
    );
  }

  function App() {
    var pageState = React.useState('dashboard');
    var currentPage = pageState[0];
    var setCurrentPage = pageState[1];

    var titleMap = {
      dashboard: '工作台', patients: '患者列表', documentation: '护理记录',
      'ai-assist': 'AI 辅助', handoff: '交接班', settings: '设置'
    };
    var pageTitle = titleMap[currentPage] || '';

    var DashboardPage = window.DashboardPage || function() {
      return React.createElement('div', { style: { padding: 24, color: C.textMuted } }, '工作台 - 加载中');
    };
    var AIDocPage = window.AIDocumentationPage || function() {
      return React.createElement('div', { style: { padding: 24, color: C.textMuted } }, 'AI辅助 - 加载中');
    };
    var HandoffPage = window.HandoffPage || function() {
      return React.createElement('div', { style: { padding: 24, color: C.textMuted } }, '交接班 - 加载中');
    };

    var Sidebar = window.Sidebar || function() { return null; };

    function renderPage() {
      if (currentPage === 'dashboard' || currentPage === 'patients') {
        return React.createElement(DashboardPage);
      } else if (currentPage === 'documentation' || currentPage === 'ai-assist') {
        return React.createElement(AIDocPage);
      } else if (currentPage === 'handoff') {
        return React.createElement(HandoffPage);
      } else {
        return React.createElement('div', { style: { padding: 40, textAlign: 'center', color: C.textMuted, fontSize: 14 } },
          React.createElement('div', { style: { fontSize: 32, marginBottom: 12 } }, '⚙'),
          '设置页面 - 开发中'
        );
      }
    }

    return React.createElement('div', {
      style: { display: 'flex', height: '100vh', background: C.bg }
    },
      React.createElement(Sidebar, { currentPage: currentPage, onNavigate: setCurrentPage }),
      React.createElement('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' } },
        React.createElement(HeaderBar, { title: pageTitle }),
        React.createElement('div', { style: { flex: 1, overflow: 'auto', padding: 20 } },
          renderPage()
        )
      )
    );
  }

  Object.assign(window, { App: App });

  var rootEl = document.getElementById('root');
  if (rootEl && ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(React.createElement(App));
  }
})();
