import { useState, useRef, useEffect } from 'react';

export default function EntryForm({ onAdd }) {
    const [rows, setRows] = useState([{ pinyin: '', chinese: '' }]);
    const [isOpen, setIsOpen] = useState(false);
    const firstInputRef = useRef(null);

    useEffect(() => {
        if (isOpen && firstInputRef.current) {
            firstInputRef.current.focus();
        }
    }, [isOpen]);

    const handleRowChange = (index, field, value) => {
        const newRows = [...rows];
        newRows[index][field] = value;
        setRows(newRows);
    };

    const addRow = () => {
        setRows([...rows, { pinyin: '', chinese: '' }]);
    };

    const removeRow = (index) => {
        setRows(rows.filter((_, i) => i !== index));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validItems = rows.filter(item => item.pinyin.trim() && item.chinese.trim());
        if (validItems.length === 0) return;
        onAdd(validItems);
        setRows([{ pinyin: '', chinese: '' }]);
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="btn"
                style={{ width: '100%', justifyContent: 'center', marginBottom: '1.5rem', padding: '1rem' }}
            >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                添加映射词条 (Add Entries)
            </button>
        );
    }

    return (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', opacity: 0.8 }}>快捷添加记录</h3>
                <button
                    onClick={() => setIsOpen(false)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                >
                    ✕
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                {rows.map((row, index) => (
                    <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                        <input
                            ref={index === 0 ? firstInputRef : null}
                            className="input-field"
                            placeholder="拼音缩写 (sys)"
                            value={row.pinyin}
                            onChange={e => handleRowChange(index, 'pinyin', e.target.value)}
                            style={{ flex: 1, padding: '0.5rem 0.75rem' }}
                        />
                        <input
                            className="input-field"
                            placeholder="中文语义 (系统)"
                            value={row.chinese}
                            onChange={e => handleRowChange(index, 'chinese', e.target.value)}
                            style={{ flex: 1, padding: '0.5rem 0.75rem' }}
                        />
                        {rows.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeRow(index)}
                                style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', width: '32px', height: '38px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                ×
                            </button>
                        )}
                    </div>
                ))}

                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button type="button" onClick={addRow} className="btn btn-secondary" style={{ fontSize: '0.85rem' }}>
                        + 继续添加一行
                    </button>
                    <button type="submit" className="btn">
                        提交保存 ({rows.filter(r => r.pinyin.trim() && r.chinese.trim()).length} 条)
                    </button>
                </div>
            </form>
        </div>
    );
}
