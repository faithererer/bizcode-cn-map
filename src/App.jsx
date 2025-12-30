import { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import EntryForm from './components/EntryForm';
import EntryList from './components/EntryList';
import DataControls from './components/DataControls';
import DataManagerModal from './components/DataManagerModal';
import { usePersistentData } from './hooks/usePersistentData';

function App() {
  const { items, addItem, addItems, deleteItem, updateItem, getSortedData, importData, exportData, clearData } = usePersistentData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isManagerOpen, setIsManagerOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bizcode_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bizcode_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const filteredItems = useMemo(() => {
    if (!searchTerm) return items;
    const lowerTerm = searchTerm.toLowerCase().trim();
    return items.filter(item =>
      item.pinyin.includes(lowerTerm) ||
      item.chinese.includes(lowerTerm)
    );
  }, [items, searchTerm]);

  const handleAddEntries = (newItems) => {
    addItems(newItems);
  };

  const handleImport = (json, mode) => {
    const result = importData(json, mode);
    if (!result.success) {
      alert("导入失败: " + result.error);
    } else {
      alert(`成功导入 ${result.count} 条记录`);
    }
    return result;
  };

  return (
    <div className="container">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main>
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <EntryForm onAdd={handleAddEntries} />

        <div style={{ margin: '1rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#6b7280', fontSize: '0.9rem' }}>
          <span>共 {filteredItems.length} 条记录 {searchTerm && `(从 ${items.length} 条中筛选)`}</span>
        </div>

        <EntryList items={filteredItems} onDelete={deleteItem} onUpdate={updateItem} />

        <DataControls
          onExport={exportData}
          onClear={clearData}
          onOpenManager={() => setIsManagerOpen(true)}
        />
      </main>

      <DataManagerModal
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
        data={getSortedData()}
        onImport={handleImport}
      />

      <footer style={{ textAlign: 'center', marginTop: '4rem', paddingBottom: '2rem', color: '#9ca3af', fontSize: '0.8rem' }}>
        <p>BizCode Map &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
