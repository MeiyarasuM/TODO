import React, { useState } from 'react';

function Memos() {
  const [memos, setMemos] = useState([]);
  const [newMemo, setNewMemo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Motivational quotes that appear when no memos exist
  const motivationalQuotes = [
    "Small daily notes become big accomplishments",
    "Your ideas deserve to be remembered",
    "Organized mind, organized life",
    "Every great project starts with a single note",
    "Capture now, achieve later"
  ];
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  const categories = ['all', 'work', 'personal', 'ideas', 'shopping'];

  const addMemo = () => {
    if (newMemo.trim() === '') {
      alert("Please enter a memo before adding!");
      return;
    }
    
    const memo = {
      id: Date.now(),
      text: newMemo,
      completed: false,
      category: selectedCategory === 'all' ? 'personal' : selectedCategory,
      createdAt: new Date().toISOString()
    };
    setMemos([...memos, memo]);
    setNewMemo('');
  };

  const toggleComplete = (id) => {
    setMemos(memos.map(memo => 
      memo.id === id ? { ...memo, completed: !memo.completed } : memo
    ));
  };

  const deleteMemo = (id) => {
    setMemos(memos.filter(memo => memo.id !== id));
  };

  const filteredMemos = memos.filter(memo => {
    const matchesSearch = memo.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || memo.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>📝 Memo Master</h1>
        <p style={styles.subtitle}>Capture your thoughts, organize your life</p>
        
        <div style={styles.motivationBadge}>
          ⚡ {memos.length > 0 ? `${memos.length} ideas captured!` : "Ready for your first note!"}
        </div>
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          
          value={newMemo}
          onChange={(e) => setNewMemo(e.target.value)}
          placeholder="What's on your mind?"
          style={styles.input}
          onKeyPress={(e) => e.key === 'Enter' && addMemo()}
        />
        <button onClick={addMemo} style={styles.addButton}>
          Add Memo
        </button>
      </div>

      <div style={styles.filterContainer}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search memos..."
          style={styles.searchInput}
        />
        <div style={styles.categoryFilter}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                ...styles.categoryButton,
                ...(selectedCategory === category ? styles.activeCategory : {})
              }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.memosContainer}>
        {filteredMemos.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📭</div>
            <p style={styles.emptyText}>No memos found</p>
            <p style={styles.emptySubtext}>{randomQuote}</p>
            <div style={styles.tipBox}>
              💡 Tip: Try adding "Review project docs" or "Buy groceries"
            </div>
          </div>
        ) : (
          filteredMemos.map(memo => (
            <div
              key={memo.id}
              style={{
                ...styles.memoCard,
                ...(memo.completed ? styles.completedMemo : {}),
                borderLeft: `4px solid ${getCategoryColor(memo.category)}`
              }}
            >
              <div style={styles.memoContent}>
                <div style={styles.memoHeader}>
                  <span style={styles.memoCategory}>
                    {memo.category}
                  </span>
                  <span style={styles.memoDate}>
                    {new Date(memo.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p style={styles.memoText}>{memo.text}</p>
              </div>
              <div style={styles.memoActions}>
                <button
                  onClick={() => toggleComplete(memo.id)}
                  style={styles.actionButton}
                >
                  {memo.completed ? '✓' : '○'}
                </button>
                <button
                  onClick={() => deleteMemo(memo.id)}
                  style={{ ...styles.actionButton, ...styles.deleteButton }}
                >
                  ×
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function getCategoryColor(category) {
  const colors = {
    work: '#3b82f6',
    personal: '#10b981',
    ideas: '#f59e0b',
    shopping: '#8b5cf6'
  };
  return colors[category] || '#94a3b8';
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    margin: '0 0 0.5rem 0',
    background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#64748b',
    margin: '0',
  },
  inputContainer: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
  },
  addButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#8b5cf6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '1rem',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
  },
  filterContainer: {
    marginBottom: '2rem',
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '1rem',
    marginBottom: '1rem',
    outline: 'none',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
  },
  categoryFilter: {
    display: 'flex',
    gap: '0.5rem',
    overflowX: 'auto',
    paddingBottom: '0.5rem',
  },
  categoryButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#e2e8f0',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    whiteSpace: 'nowrap',
  },
  activeCategory: {
    backgroundColor: '#8b5cf6',
    color: 'white',
  },
  memosContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '2rem',
  },
  memoCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease',
  },
  completedMemo: {
    opacity: 0.7,
    backgroundColor: '#f1f5f9',
  },
  memoContent: {
    flex: 1,
  },
  memoHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  memoCategory: {
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    backgroundColor: '#f1f5f9',
    textTransform: 'capitalize',
  },
  memoDate: {
    fontSize: '0.75rem',
    color: '#64748b',
  },
  memoText: {
    margin: '0',
    fontSize: '1rem',
    lineHeight: '1.5',
  },
  memoActions: {
    display: 'flex',
    gap: '0.5rem',
    marginLeft: '1rem',
  },
  actionButton: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '1px solid #e2e8f0',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  deleteButton: {
    color: '#ef4444',
    borderColor: '#fecaca',
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 0',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  emptyIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
    opacity: 0.5,
  },
  emptyText: {
    fontSize: '1.25rem',
    fontWeight: '600',
    margin: '0 0 0.25rem 0',
    color: '#334155',
  },
  emptySubtext: {
    fontSize: '0.9rem',
    color: '#4b5563',
    margin: '0.5rem 0 0',
    fontStyle: 'italic',
    maxWidth: '300px',
    // eslint-disable-next-line no-dupe-keys
    margin: '0.5rem auto 0'
  },
  tipBox: {
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    padding: '0.75rem',
    borderRadius: '8px',
    marginTop: '1rem',
    fontSize: '0.9rem',
    maxWidth: '300px',
    margin: '1rem auto 0'
  },
  motivationBadge: {
    backgroundColor: '#f0fdf4',
    color: '#166534',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    marginTop: '0.5rem',
    display: 'inline-block',
    border: '1px solid #bbf7d0'
  }
};

export default Memos;