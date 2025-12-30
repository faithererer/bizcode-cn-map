
export default function DataControls({ onImport, onExport, onClear, onOpenManager }) {
    const handleClear = () => {
        if (window.confirm("确定要清空所有数据吗？此操作不可恢复。(Are you sure you want to clear all data?)")) {
            onClear();
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>

            <button onClick={onOpenManager} className="btn" style={{ backgroundColor: '#6366f1' }}>
                <span style={{ marginRight: '0.5rem' }}>⚙️</span> 数据管理 (Preview & Paste)
            </button>

            <button onClick={onExport} className="btn" style={{ backgroundColor: '#10b981' }}>
                <span style={{ marginRight: '0.5rem' }}>⬇</span> 导出文件 (Export File)
            </button>

            <div style={{ width: '1px', height: '24px', background: 'rgba(0,0,0,0.1)', margin: '0 0.5rem' }}></div>

            <button onClick={handleClear} style={{ color: '#ef4444', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.85rem', textDecoration: 'underline' }}>
                清空库 (Clear All)
            </button>
        </div>
    );
}
