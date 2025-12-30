import { useState } from 'react';

export default function EntryList({ items, onDelete, onUpdate }) {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ pinyin: '', chinese: '' });

    const startEdit = (item) => {
        setEditingId(item.id);
        setEditForm({ pinyin: item.pinyin, chinese: item.chinese });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({ pinyin: '', chinese: '' });
    };

    const saveEdit = (id) => {
        if (editForm.pinyin.trim() && editForm.chinese.trim()) {
            onUpdate(id, editForm.pinyin, editForm.chinese);
            setEditingId(null);
        }
    };

    if (items.length === 0) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem', color: '#9ca3af', fontStyle: 'italic' }}>
                暂无数据，请添加或搜索其他关键词 (No items found)
            </div>
        );
    }

    return (
        <div className="card-grid">
            {items.map(item => (
                <div key={item.id} className="glass-panel entry-card animate-fade-in" style={{ borderColor: editingId === item.id ? 'var(--primary-color)' : 'var(--glass-border)' }}>
                    {editingId === item.id ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <input
                                className="input-field"
                                value={editForm.pinyin}
                                onChange={(e) => setEditForm(prev => ({ ...prev, pinyin: e.target.value }))}
                                placeholder="拼音"
                                autoFocus
                                style={{ padding: '0.4rem', fontSize: '0.9rem' }}
                            />
                            <input
                                className="input-field"
                                value={editForm.chinese}
                                onChange={(e) => setEditForm(prev => ({ ...prev, chinese: e.target.value }))}
                                placeholder="中文"
                                style={{ padding: '0.4rem', fontSize: '0.9rem' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <button
                                    onClick={() => saveEdit(item.id)}
                                    className="btn"
                                    style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
                                >
                                    保存
                                </button>
                                <button
                                    onClick={cancelEdit}
                                    className="btn btn-secondary"
                                    style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem' }}
                                >
                                    取消
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <div className="tag" style={{ marginBottom: '0.5rem' }}>{item.pinyin}</div>
                                    <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-color)' }}>
                                        {item.chinese}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.2rem' }}>
                                    <button
                                        onClick={() => startEdit(item)}
                                        style={{ background: 'transparent', border: 'none', color: 'var(--primary-color)', opacity: 0.8, cursor: 'pointer', fontSize: '1rem', padding: '0 0.4rem' }}
                                        title="Edit"
                                    >
                                        ✎
                                    </button>
                                    <button
                                        onClick={() => onDelete(item.id)}
                                        style={{ background: 'transparent', border: 'none', color: '#ef4444', opacity: 0.6, cursor: 'pointer', fontSize: '1.2rem', padding: '0 0.4rem' }}
                                        title="Delete"
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>
                            <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#9ca3af' }}>
                                {new Date(item.createdAt).toLocaleString()}
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}
