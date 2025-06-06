import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import './styles/App.css';

// Icons
const MicrophoneIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="micGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#F97316', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#C026D3', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#9333EA', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="micGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="0.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M12 3a2 2 0 0 0-2 2v5a2 2 0 0 0 4 0V5a2 2 0 0 0-2-2z" 
      stroke="url(#micGradient)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" filter="url(#micGlow)" />
    <path d="M19 10v1a7 7 0 0 1-14 0v-1" 
      stroke="url(#micGradient)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" filter="url(#micGlow)" />
    <path d="M12 15v4M9 19h6" 
      stroke="url(#micGradient)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" filter="url(#micGlow)" />
  </svg>
);

const MicrophoneIconLarge = () => (
  <svg className="icon-lg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="micLargeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#F97316', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#C026D3', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#9333EA', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="micLargeGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="0.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M12 3a2 2 0 0 0-2 2v5a2 2 0 0 0 4 0V5a2 2 0 0 0-2-2z" 
      stroke="url(#micLargeGradient)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" filter="url(#micLargeGlow)" />
    <path d="M19 10v1a7 7 0 0 1-14 0v-1" 
      stroke="url(#micLargeGradient)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" filter="url(#micLargeGlow)" />
    <path d="M12 15v4M9 19h6" 
      stroke="url(#micLargeGradient)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" filter="url(#micLargeGlow)" />
  </svg>
);

const SunIcon = () => (
  <svg className="icon" viewBox="0 0 24 24">
    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="icon" viewBox="0 0 24 24">
    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />
  </svg>
);

const TrashIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="trashGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'currentColor', stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: 'currentColor', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="trashGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="0.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" 
      stroke="url(#trashGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#trashGlow)" />
  </svg>
);

const App = () => {
  const [files, setFiles] = useState([]);
  const [theme, setTheme] = useState('light');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Listen for processing status updates
    window.electron.onProcessingStatus(({ filePath, status, instrumentalPath, acapellaPath, error, progress }) => {
      setFiles(prevFiles => 
        prevFiles.map(file => 
          file.path === filePath 
            ? { ...file, status, instrumentalPath, acapellaPath, error, progress }
            : file
        )
      );
    });

    return () => {
      // Cleanup is handled by the preload script
    };
  }, []);

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      path: file.path,
      name: file.name,
      status: 'pending',
      outputPath: null,
      error: null
    }));
    setFiles(prevFiles => [...prevFiles, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.flac', '.aac', '.ogg', '.m4a', '.wma', '.aiff', '.alac'],
      'video/*': ['.mp4', '.avi', '.mov', '.mkv', '.wmv', '.flv', '.webm', '.m4v', '.3gp']
    }
  });

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const removeFile = (filePath) => {
    setFiles(prevFiles => prevFiles.filter(file => file.path !== filePath));
  };

  const clearAllFiles = () => {
    setFiles([]);
  };

  const processFiles = async () => {
    if (files.length === 0 || isProcessing) return;

    setIsProcessing(true);
    const pendingFiles = files.filter(file => file.status === 'pending');

    for (const file of pendingFiles) {
      try {
        await window.electron.processAudio(file.path);
      } catch (error) {
        console.error('Error processing file:', error);
      }
    }

    setIsProcessing(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'processing':
        return '⟳';
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <header>
        <h1>
          <MicrophoneIcon />
          <span className="logo-text">
            <span className="logo-primary">Vocal</span>
            <span className="logo-secondary">Remover</span>
          </span>
        </h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </button>
      </header>

      <main>
        <div className="app-description">
          <h2 className="description-main">Remove Vocals from Audio & Video Files</h2>
          <p className="description-sub">
            Drop your audio or video files here to create karaoke versions. Supports various formats including MP3, WAV, FLAC, AAC, OGG, MP4, AVI, MOV, and more.
            All processing happens locally on your device.
          </p>
        </div>

        <div
          {...getRootProps()}
          className={`drop-zone ${isDragActive ? 'dragging' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="drop-zone-content">
            <MicrophoneIconLarge />
            <p>Drag & drop audio files here</p>
            <p className="drop-zone-hint">or click to browse</p>
            <button className="browse-button">
              Browse Files
            </button>
          </div>
        </div>

        {files.length > 0 && (
          <div className="file-list">
            <div className="file-list-header">
              <div className="file-list-title">
                <h2>Files</h2>
                <span className="file-count">({files.length})</span>
              </div>
              <button className="clear-all-button" onClick={clearAllFiles}>
                <TrashIcon />
                <span>Clear All</span>
              </button>
            </div>

            {files.map((file) => (
              <div
                key={file.path}
                className="file-item"
                data-status={file.status}
              >
                <div className="file-info">
                  <span className="file-name">{file.name}</span>
                  {file.progress && (
                    <span className="file-progress">{file.progress}</span>
                  )}
                  {file.instrumentalPath && (
                    <span className="file-output">
                      Instrumental: {file.instrumentalPath.split('/').pop()}
                    </span>
                  )}
                  {file.acapellaPath && (
                    <span className="file-output">
                      Acapella: {file.acapellaPath.split('/').pop()}
                    </span>
                  )}
                  {file.error && (
                    <span className="file-error">{file.error}</span>
                  )}
                </div>
                <div className="file-actions">
                  <span className="file-status">
                    {getStatusIcon(file.status)}
                  </span>
                  <button
                    className="remove-file-button"
                    onClick={() => removeFile(file.path)}
                  >
                    <TrashIcon />
                    <span className="remove-text">Remove</span>
                  </button>
                </div>
              </div>
            ))}

            <button
              className={`clean-button ${files.every(f => f.status === 'success') ? 'success' : ''}`}
              onClick={processFiles}
              disabled={isProcessing || files.every(f => f.status === 'success')}
            >
              {isProcessing ? 'Processing...' : 'Remove Vocals'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App; 