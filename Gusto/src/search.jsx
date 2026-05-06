// Search & filter functionality

function SearchBar({ value, onChange, placeholder = "Buscar planes, venues..." }) {
  return (
    <div style={{
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
    }}>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '11px 14px 11px 36px',
          fontSize: 14,
          border: '.5px solid var(--line)',
          borderRadius: 'var(--radius)',
          background: 'var(--panel)',
          color: 'var(--ink)',
          fontFamily: 'inherit',
          transition: 'border-color .2s, background .2s',
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = 'var(--line-2)';
          e.currentTarget.style.background = 'var(--bg)';
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = 'var(--line)';
          e.currentTarget.style.background = 'var(--panel)';
        }}
      />
      <span style={{
        position: 'absolute',
        left: 12,
        color: 'var(--ink-dim)',
        fontSize: 14,
        pointerEvents: 'none',
      }}>
        🔍
      </span>
    </div>
  );
}

function FilterPills({ categories, active, onChange }) {
  return (
    <div style={{
      display: 'flex',
      gap: 8,
      padding: '12px 16px',
      overflowX: 'auto',
      scrollbarWidth: 'none',
    }}>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className="chip"
          data-active={active === cat.id}
          style={{
            cursor: 'pointer',
            transition: 'all .15s',
          }}
        >
          <span>{cat.dot}</span> {cat.label}
        </button>
      ))}
    </div>
  );
}

Object.assign(window, { SearchBar, FilterPills });
