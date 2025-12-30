import { useState, useEffect } from 'react';

const STORAGE_KEY = 'bizcode_map_data_v1';

export function usePersistentData() {
    const [items, setItems] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from LocalStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setItems(JSON.parse(stored));
            }
        } catch (e) {
            console.error("Failed to load data from localStorage", e);
        }
        setIsLoaded(true);
    }, []);

    // Save to LocalStorage whenever items change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        }
    }, [items, isLoaded]);

    const addItem = (pinyin, chinese) => {
        const newItem = {
            id: crypto.randomUUID(),
            pinyin: pinyin.toLowerCase().trim(),
            chinese: chinese.trim(),
            createdAt: Date.now(),
        };
        setItems(prev => [newItem, ...prev]);
    };

    const addItems = (newItems) => {
        const formattedItems = newItems.map(item => ({
            id: crypto.randomUUID(),
            pinyin: (item.pinyin || item.key || '').toLowerCase().trim(),
            chinese: (item.chinese || item.value || '').trim(),
            createdAt: Date.now(),
        })).filter(item => item.pinyin && item.chinese);

        setItems(prev => [...formattedItems, ...prev]);
    };

    const deleteItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const updateItem = (id, newPinyin, newChinese) => {
        setItems(prev => prev.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    pinyin: newPinyin.toLowerCase().trim(),
                    chinese: newChinese.trim()
                };
            }
            return item;
        }));
    };

    const importData = (jsonData, mode = 'append') => {
        try {
            const parsed = JSON.parse(jsonData);
            let importedItems = [];

            if (Array.isArray(parsed)) {
                // Handle legacy array format or my internal exports
                importedItems = parsed.map(item => ({
                    id: item.id || crypto.randomUUID(),
                    pinyin: (item.pinyin || Object.keys(item).find(k => k !== 'chinese' && k !== 'id' && k !== 'createdAt') || '').toLowerCase().trim(),
                    chinese: (item.chinese || item[Object.keys(item).find(k => k !== 'pinyin' && k !== 'id' && k !== 'createdAt')] || '').trim(),
                    createdAt: item.createdAt || Date.now()
                }));
            } else if (typeof parsed === 'object' && parsed !== null) {
                // Handle new KV object format: { "AYTK": "按月退款" }
                importedItems = Object.entries(parsed).map(([key, value]) => ({
                    id: crypto.randomUUID(),
                    pinyin: key.toLowerCase().trim(),
                    chinese: String(value).trim(),
                    createdAt: Date.now()
                }));
            } else {
                throw new Error("Invalid structure");
            }

            importedItems = importedItems.filter(i => i.pinyin && i.chinese);

            if (mode === 'replace') {
                setItems(importedItems);
            } else {
                setItems(prev => [...importedItems, ...prev]);
            }
            return { success: true, count: importedItems.length };
        } catch (e) {
            console.error("Import failed", e);
            return { success: false, error: e.message };
        }
    };

    const exportData = () => {
        const kvData = getSortedData();
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(kvData, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "pinyin_map_backup.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    };

    const getSortedData = () => {
        // Sort items by pinyin alphabetically
        const sortedItems = [...items].sort((a, b) => a.pinyin.localeCompare(b.pinyin));

        // Convert to Key-Value object: { "PINYIN": "Chinese" }
        const kvObject = {};
        sortedItems.forEach(item => {
            kvObject[item.pinyin.toUpperCase()] = item.chinese;
        });
        return kvObject;
    };

    return {
        items,
        addItem,
        addItems,
        deleteItem,
        updateItem,
        getSortedData,
        importData,
        exportData,
        clearData: () => setItems([])
    };
}
