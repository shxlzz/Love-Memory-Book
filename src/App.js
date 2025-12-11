// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

// --- COMPONENT: Timeline View ---
const TimelineView = ({ timelineEntries, onDeleteEntry }) => {
  const sortedEntries = [...timelineEntries].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="timeline-container">
      <h2 className="timeline-title">📅 Our Timeline</h2>
      <div className="timeline">
        {sortedEntries.length === 0 ? (
          <p className="empty-message">No memories yet. Start creating moments together!</p>
        ) : (
          sortedEntries.map((entry, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-date">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                <p className="timeline-text">{entry.text}</p>
                {entry.mediaFiles && entry.mediaFiles.length > 0 && (
                  <div className="timeline-media">
                    {entry.mediaFiles.map((file, idx) => (
                      <img key={idx} src={file} alt={`Memory ${idx}`} className="timeline-media-thumbnail" />
                    ))}
                  </div>
                )}
                <button className="delete-btn" onClick={() => onDeleteEntry(index)}>🗑️ Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// --- COMPONENT: Our Firsts Section ---
const OurFirstsSection = ({ firsts, setFirsts }) => {
  const firstsPrompts = [
    { key: 'firstMeeting', label: '💫 First Meeting' },
    { key: 'firstDate', label: '🍽️ First Date' },
    { key: 'firstKiss', label: '💋 First Kiss' },
    { key: 'firstLoveWords', label: '💬 First "I Love You"' },
    { key: 'firstTrip', label: '✈️ First Trip Together' },
    { key: 'firstGift', label: '🎁 First Gift' },
  ];

  const handleFirstChange = (key, value) => {
    setFirsts({ ...firsts, [key]: value });
  };

  return (
    <div className="our-firsts-container">
      <h2>💑 Our Firsts - Key Milestones</h2>
      <div className="firsts-grid">
        {firstsPrompts.map((prompt) => (
          <div key={prompt.key} className="first-card">
            <label>{prompt.label}</label>
            <input
              type="date"
              value={firsts[prompt.key] || ''}
              onChange={(e) => handleFirstChange(prompt.key, e.target.value)}
              className="first-date-input"
            />
            <textarea
              placeholder={`Tell the story of our ${prompt.label.toLowerCase()}`}
              value={firsts[prompt.key + '_story'] || ''}
              onChange={(e) => handleFirstChange(prompt.key + '_story', e.target.value)}
              className="first-story-input"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// --- COMPONENT: Memory Entry Form ---
const MemoryForm = ({ onAddMemory }) => {
  const [memoryText, setMemoryText] = useState('');
  const [memoryDate, setMemoryDate] = useState(new Date().toISOString().split('T')[0]);
  const [mediaFiles, setMediaFiles] = useState([]);

  const handleMediaUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setMediaFiles((prev) => [...prev, event.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = () => {
    if (!memoryText.trim()) return;
    onAddMemory({
      text: memoryText,
      date: memoryDate,
      mediaFiles: mediaFiles,
    });
    setMemoryText('');
    setMemoryDate(new Date().toISOString().split('T')[0]);
    setMediaFiles([]);
  };

  const removeMedia = (index) => {
    setMediaFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="memory-form">
      <h3>Add New Memory</h3>
      <div className="form-group">
        <label>Date:</label>
        <input
          type="date"
          value={memoryDate}
          onChange={(e) => setMemoryDate(e.target.value)}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Memory:</label>
        <textarea
          value={memoryText}
          onChange={(e) => setMemoryText(e.target.value)}
          placeholder="Write your memory here..."
          className="form-textarea"
        />
      </div>
      <div className="form-group">
        <label>Attach Photos/Videos:</label>
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleMediaUpload}
          className="form-input"
        />
        {mediaFiles.length > 0 && (
          <div className="media-preview">
            {mediaFiles.map((file, index) => (
              <div key={index} className="media-item">
                <img src={file} alt={`Preview ${index}`} className="media-thumbnail" />
                <button type="button" onClick={() => removeMedia(index)} className="remove-media-btn">✕</button>
              </div>
            ))}
          </div>
        )}
      </div>
      <button onClick={handleSubmit} className="submit-btn" disabled={!memoryText.trim()}>
        Save Memory ❤️
      </button>
    </div>
  );
};

// --- COMPONENT: The Diary Page ---
const DiaryBook = ({ theme, entries, currentInput, setCurrentInput, handleSave, onAddMemory, onDeleteEntry, firsts, setFirsts }) => {
  return (
    <div className={`diary-container theme-${theme}`}>
      <div className="diary-book">
        {/* --- Left Page: Past Memories --- */}
        <div className="diary-page left-page">
          <h2>📖 Our Memories</h2>
          <div className="entries-list">
            {entries.length === 0 ? (
              <p style={{ fontStyle: 'italic', opacity: 0.7 }}>No memories yet. Start creating some!</p>
            ) : (
              entries.map((entry, index) => (
                <div key={index} className="memory-entry">
                  <span className="entry-date">{new Date(entry.date).toLocaleDateString()}</span>
                  <p>{entry.text}</p>
                  {entry.mediaFiles && entry.mediaFiles.length > 0 && (
                    <div className="media-gallery">
                      {entry.mediaFiles.map((file, idx) => (
                        <img key={idx} src={file} alt={`Memory ${idx}`} className="memory-media" />
                      ))}
                    </div>
                  )}
                  <button className="delete-btn" onClick={() => onDeleteEntry(index)}>Delete</button>
                  {index < entries.length - 1 && <hr className="divider" />}
                </div>
              ))
            )}
          </div>
        </div>

        {/* --- Spine --- */}
        <div className="book-spine"></div>

        {/* --- Right Page: Writing Area --- */}
        <div className="diary-page right-page">
          <h2>✍️ Add Memory</h2>
          <MemoryForm onAddMemory={onAddMemory} />
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  // --- STATE MANAGEMENT ---
  const [theme, setTheme] = useState('classic');
  const [currentInput, setCurrentInput] = useState('');
  const [entries, setEntries] = useState([]);
  const [activeTab, setActiveTab] = useState('diary'); // 'diary', 'timeline', 'firsts'
  const [firsts, setFirsts] = useState({});

  // Load data from localStorage
  useEffect(() => {
    const savedEntries = localStorage.getItem('loveBookEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
    const savedTheme = localStorage.getItem('loveBookTheme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
    const savedFirsts = localStorage.getItem('loveBookFirsts');
    if (savedFirsts) {
      setFirsts(JSON.parse(savedFirsts));
    }
  }, []);

  // Save entries to localStorage
  useEffect(() => {
    localStorage.setItem('loveBookEntries', JSON.stringify(entries));
  }, [entries]);

  // Save firsts to localStorage
  useEffect(() => {
    localStorage.setItem('loveBookFirsts', JSON.stringify(firsts));
  }, [firsts]);

  // Add new memory
  const handleAddMemory = (memory) => {
    const newEntry = {
      text: memory.text,
      date: memory.date,
      mediaFiles: memory.mediaFiles || [],
    };
    setEntries([newEntry, ...entries]);
    alert('Memory saved successfully! ❤️');
  };

  // Delete memory
  const handleDeleteEntry = (index) => {
    if (window.confirm('Are you sure you want to delete this memory?')) {
      setEntries(entries.filter((_, i) => i !== index));
    }
  };

  // Theme change handler
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('loveBookTheme', newTheme);
  };

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <h1>❤️ Our Love Memory Book</h1>
        <div className="header-controls">
          <div className="theme-selector">
            <label>Choose Style: </label>
            <select value={theme} onChange={(e) => handleThemeChange(e.target.value)}>
              <option value="classic">Classic Romance</option>
              <option value="vintage">Vintage Traveller</option>
              <option value="modern">Modern Minimalist</option>
              <option value="midnight">Midnight Secret</option>
            </select>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="nav-tabs">
        <button 
          className={`tab-button ${activeTab === 'diary' ? 'active' : ''}`}
          onClick={() => setActiveTab('diary')}
        >
          📖 Diary
        </button>
        <button 
          className={`tab-button ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          📅 Timeline
        </button>
        <button 
          className={`tab-button ${activeTab === 'firsts' ? 'active' : ''}`}
          onClick={() => setActiveTab('firsts')}
        >
          💑 Our Firsts
        </button>
      </div>

      {/* Content Sections */}
      <div className="content-container">
        {activeTab === 'diary' && (
          <DiaryBook 
            theme={theme}
            entries={entries}
            currentInput={currentInput}
            setCurrentInput={setCurrentInput}
            onAddMemory={handleAddMemory}
            onDeleteEntry={handleDeleteEntry}
            firsts={firsts}
            setFirsts={setFirsts}
          />
        )}
        {activeTab === 'timeline' && (
          <TimelineView timelineEntries={entries} onDeleteEntry={handleDeleteEntry} />
        )}
        {activeTab === 'firsts' && (
          <OurFirstsSection firsts={firsts} setFirsts={setFirsts} />
        )}
      </div>
    </div>
  );
}

export default App;
