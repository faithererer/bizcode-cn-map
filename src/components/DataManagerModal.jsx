import { useState } from 'react';

export default function DataManagerModal({ isOpen, onClose, data, onImport }) {
    const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'import'
    const [pasteData, setPasteData] = useState('');
    const [showToast, setShowToast] = useState(false);

    const formattedJson = JSON.stringify(data, null, 2);

    const handleCopy = () => {
        navigator.clipboard.writeText(formattedJson);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
    };

    const handleApplyPaste = (mode) => {
        if (!pasteData.trim()) return;
        const result = onImport(pasteData, mode);
        if (result.success) {
            setPasteData('');
            onClose();
        } else {
            alert("解析失败，请检查 JSON 格式: " + result.error);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="glass-panel modal-content animate-fade-in"
                onClick={e => e.stopPropagation()}
                style={{ padding: '1.5rem' }}
            >
                <div className="tab-nav">
                    <button
                        className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('preview')}
                    >
                        导出 & 预览
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'import' ? 'active' : ''}`}
                        onClick={() => setActiveTab('import')}
                    >
                        粘贴导入
                    </button>
                </div>

                {activeTab === 'preview' ? (
                    <div style={{ position: 'relative' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.85rem', opacity: 0.7 }}>当前库中共有 {data.length} 条记录</span>
                            <button onClick={handleCopy} className="btn" style={{ fontSize: '0.85rem' }}>
                                复制 JSON
                            </button>
                        </div>
                        {showToast && <div className="copy-toast">已复制到剪贴板!</div>}
                        <textarea
                            readOnly
                            className="code-area"
                            value={formattedJson}
                        />
                    </div>
                ) : (
                    <div>
                        <p style={{ fontSize: '0.85rem', marginBottom: '1rem', opacity: 0.8 }}>
                            请粘贴 JSON 数据数组格式 (Please paste valid JSON array):
                        </p>
                        <textarea
                            className="code-area"
                            placeholder='[{"pinyin":"sys", "chinese":"系统"}]'
                            value={pasteData}
                            onChange={e => setPasteData(e.target.value)}
                        />
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={() => handleApplyPaste('append')} className="btn btn-secondary">
                                追加导入
                            </button>
                            <button
                                onClick={() => {
                                    if (window.confirm("全量覆盖将清空当前数据，确定吗？")) {
                                        handleApplyPaste('replace');
                                    }
                                }}
                                className="btn"
                                style={{ background: '#ef4444' }}
                            >
                                全量覆盖
                            </button>
                        </div>
                    </div>
                )}

                <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', textAlign: 'right' }}>
                    <button onClick={onClose} className="btn btn-secondary">关闭</button>
                </div>
            </div>
        </div>
    );
}
