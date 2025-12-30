
export default function SearchBar({ value, onChange }) {
    return (
        <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem', color: '#9ca3af' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
                type="text"
                className="input-field"
                placeholder="输入拼音或中文进行检索 (Type Pinyin or Chinese)..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                style={{ border: 'none', background: 'transparent', padding: '0.5rem', boxShadow: 'none' }}
                autoFocus
            />
        </div>
    );
}
