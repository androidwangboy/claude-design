// AI Nursing Documentation: Core UI Primitives (React 18 + Babel Standalone)
(function(){
  // Design tokens
  const designTokens = {
    colors: {
      bg: '#0f1117',
      bgElevated: '#1a1d27',
      bgHover: '#252836',
      border: '#2a2d3a',
      text: '#e8e8ec',
      textSecondary: '#9ca3af',
      textMuted: '#6b7280',
      primary: '#00C9A7',
      primaryDark: '#00a88a',
      danger: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
      ai: '#7c5cfc',
      aiGlow: 'rgba(124, 92, 252, 0.15)',
    },
    radii: { sm: 6, md: 10, lg: 16, xl: 24 },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    fonts: {
      body: "-apple-system, 'SF Pro Text', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      mono: "'SF Mono', 'Fira Code', monospace",
    }
  };

  const c = designTokens.colors;
  const r = designTokens.radii;
  const s = designTokens.spacing;

  // Badge
  function Badge({ status = 'blue', label, children, style: extraStyle }) {
    const colorMap = { green: c.primary, yellow: c.warning, red: c.danger, blue: c.info, purple: c.ai };
    const color = colorMap[status] || c.info;
    const text = children != null ? children : (label != null ? label : status);
    return React.createElement('span', {
      style: Object.assign({
        display: 'inline-block', padding: '2px 8px', borderRadius: 999,
        fontSize: 12, fontFamily: designTokens.fonts.body,
        backgroundColor: color, color: '#fff',
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.15)',
        lineHeight: '18px', fontWeight: 500,
      }, extraStyle)
    }, text);
  }

  // Card
  function Card({ children, style: extraStyle }) {
    return React.createElement('div', {
      style: Object.assign({
        backgroundColor: c.bgElevated, border: '1px solid ' + c.border,
        borderRadius: r.md, padding: s.md, color: c.text,
        boxShadow: '0 2px 8px rgba(0,0,0,.25)',
      }, extraStyle)
    }, children);
  }

  // Button
  function Button({ variant = 'primary', children, onClick, style: extraStyle, disabled }) {
    const colors = {
      primary: { bg: c.primary, text: '#041015', hover: c.primaryDark },
      secondary: { bg: c.bgElevated, text: c.text, hover: c.bgHover },
      danger: { bg: c.danger, text: '#fff', hover: '#e11d48' },
    };
    const clr = colors[variant] || colors.primary;
    var [hover, setHover] = React.useState(false);
    return React.createElement('button', {
      onClick: onClick, disabled: disabled,
      onMouseEnter: function() { setHover(true); },
      onMouseLeave: function() { setHover(false); },
      style: Object.assign({
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        padding: '8px 14px', borderRadius: r.sm, border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: designTokens.fonts.body, fontSize: 13, fontWeight: 500,
        backgroundColor: hover ? clr.hover : clr.bg,
        color: clr.text, outline: 'none',
        boxShadow: '0 2px 6px rgba(0,0,0,.25)',
        transition: 'transform .15s ease, box-shadow .15s ease',
        opacity: disabled ? 0.6 : 1,
      }, extraStyle)
    }, children);
  }

  // IconButton
  function IconButton({ onClick, style: extraStyle, children }) {
    var [hover, setHover] = React.useState(false);
    return React.createElement('button', {
      onClick: onClick,
      onMouseEnter: function() { setHover(true); },
      onMouseLeave: function() { setHover(false); },
      style: Object.assign({
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 36, height: 36, borderRadius: '50%',
        border: '1px solid ' + c.border, backgroundColor: c.bgElevated,
        color: c.text, cursor: 'pointer',
        transition: 'background .2s ease',
        background: hover ? c.bgHover : c.bgElevated,
      }, extraStyle)
    }, children);
  }

  // TextInput
  function TextInput({ value, onChange, placeholder, type, style: extraStyle }) {
    return React.createElement('input', {
      type: type || 'text', value: value,
      onChange: function(e) { onChange && onChange(e.target.value); },
      placeholder: placeholder,
      style: Object.assign({
        width: '100%', padding: '8px 12px', borderRadius: r.sm,
        backgroundColor: '#1a1f2b', border: '1px solid ' + c.border,
        color: c.text, outline: 'none', fontFamily: designTokens.fonts.body,
        fontSize: 14,
      }, extraStyle)
    });
  }

  // ProgressBar
  function ProgressBar({ value, style: extraStyle }) {
    var v = Math.max(0, Math.min(100, value || 0));
    return React.createElement('div', {
      style: Object.assign({
        width: '100%', height: 8, backgroundColor: '#2a2f43',
        borderRadius: 999, overflow: 'hidden', border: '1px solid ' + c.border,
      }, extraStyle)
    }, React.createElement('div', {
      style: {
        height: '100%', width: v + '%',
        background: 'linear-gradient(90deg, ' + c.primary + ', ' + c.ai + ')',
        transition: 'width .3s ease',
      }
    }));
  }

  // Sparkline
  function Sparkline({ data, width, height, color }) {
    var w = width || 120, h = height || 40, col = color || c.info;
    if (!Array.isArray(data) || data.length === 0) {
      return React.createElement('svg', { width: w, height: h });
    }
    var min = Math.min.apply(null, data), max = Math.max.apply(null, data);
    var range = (max - min) || 1;
    var pts = data.map(function(v, i) {
      var x = (i / (data.length - 1 || 1)) * w;
      var y = h - ((v - min) / range) * h;
      return x + ',' + y;
    }).join(' ');
    var areaPath = 'M0,' + h + ' L' + pts + ' L' + w + ',' + h + ' Z';
    return React.createElement('svg', { width: w, height: h, style: { display: 'block' } },
      React.createElement('path', { d: areaPath, fill: col, opacity: 0.12 }),
      React.createElement('polyline', { points: pts, fill: 'none', stroke: col, strokeWidth: 2, vectorEffect: 'non-scaling-stroke' })
    );
  }

  // Avatar
  function Avatar({ name, size, src }) {
    var sz = size || 40;
    var initials = (name || '?').trim().charAt(0);
    var hue = 0;
    for (var i = 0; i < (name||'u').length; i++) { hue = Math.imul(31, hue) + (name||'u').charCodeAt(i) | 0; }
    hue = Math.abs(hue) % 360;
    var bg = 'hsl(' + hue + ', 65%, 45%)';
    var wrapper = {
      width: sz, height: sz, borderRadius: '50%',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', fontFamily: designTokens.fonts.body,
      fontWeight: 'bold', color: '#fff', backgroundColor: bg, flexShrink: 0,
    };
    if (src) {
      return React.createElement('div', { style: wrapper },
        React.createElement('img', { src: src, alt: name, style: { width: '100%', height: '100%', objectFit: 'cover' } })
      );
    }
    return React.createElement('div', { style: wrapper }, initials);
  }

  // Section
  function Section({ title, subtitle, children }) {
    return React.createElement('section', { style: { padding: s.lg + 'px 0' } },
      React.createElement('div', { style: { margin: 0, fontSize: 13, color: c.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 } }, title),
      subtitle ? React.createElement('div', { style: { margin: '4px 0 8px 0', fontSize: 12, color: c.textMuted } }, subtitle) : null,
      children
    );
  }

  // Timeline
  function Timeline({ items }) {
    var its = items || [];
    return React.createElement('div', { style: { position: 'relative', paddingLeft: 24 } },
      React.createElement('div', { style: { position: 'absolute', left: 12, top: 0, bottom: 0, width: 2, background: c.border } }),
      its.map(function(it, idx) {
        return React.createElement('div', { key: idx, style: { display: 'flex', alignItems: 'flex-start', padding: '8px 0' } },
          React.createElement('span', { style: { width: 8, height: 8, borderRadius: '50%', background: c.primary, marginTop: 6, marginLeft: -20, flexShrink: 0 } }),
          React.createElement('div', { style: { paddingLeft: 12 } },
            React.createElement('div', { style: { fontSize: 13, color: c.text } }, it.title || it.label),
            React.createElement('div', { style: { fontSize: 11, color: c.textSecondary } }, it.time)
          )
        );
      })
    );
  }

  // Expose to window
  Object.assign(window, {
    Badge: Badge, Card: Card, Button: Button, IconButton: IconButton,
    TextInput: TextInput, ProgressBar: ProgressBar, Sparkline: Sparkline,
    Avatar: Avatar, Section: Section, Timeline: Timeline, designTokens: designTokens
  });
})();
