
export default function Header({ theme, toggleTheme }) {
    return (
        <header className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <button
                onClick={toggleTheme}
                style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '1rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: '50%',
                    color: 'var(--text-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.2s',
                    fontSize: '1.2rem'
                }}
                title="Toggle Theme"
            >
                {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em', background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                拼音语义映射库
            </h1>
            <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>
                快速检索 · 本地存储 · 安全高效
            </p>
        </header>
    );
}
