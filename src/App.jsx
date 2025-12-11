import { useState } from 'react';
import { SGPACalculator } from './components/SGPACalculator';
import { CGPACalculator } from './components/CGPACalculator';

function App() {
  const [activeTab, setActiveTab] = useState('sgpa');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--background)', position: 'relative', overflow: 'hidden' }}>
      {/* Background Decor */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '24rem',
        background: 'linear-gradient(135deg, #e0e7ff 0%, #fae8ff 100%)', zIndex: 0,
        clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)'
      }} />
      <div style={{
        position: 'absolute', top: '-6rem', right: '-6rem', width: '24rem', height: '24rem',
        backgroundColor: '#e9d5ff', borderRadius: '50%', filter: 'blur(64px)', opacity: 0.5
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '3rem 1rem' }}>
        <header className="text-center mb-12 animate-fade-in">
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>
            KTU <span className="gradient-text">Calculator</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
            Calculate your SGPA, CGPA & Percentage instantly
          </p>
        </header>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <div className="glass-panel" style={{ padding: '0.375rem', display: 'flex', gap: '0.5rem', borderRadius: '1rem' }}>
            <button
              onClick={() => setActiveTab('sgpa')}
              className="btn"
              style={{
                backgroundColor: activeTab === 'sgpa' ? 'var(--primary)' : 'transparent',
                color: activeTab === 'sgpa' ? 'white' : 'var(--text-muted)',
                boxShadow: activeTab === 'sgpa' ? '0 4px 6px -1px rgba(79, 70, 229, 0.3)' : 'none',
                minWidth: '160px'
              }}
            >
              SGPA Calculator
            </button>
            <button
              onClick={() => setActiveTab('cgpa')}
              className="btn"
              style={{
                backgroundColor: activeTab === 'cgpa' ? 'var(--secondary)' : 'transparent',
                color: activeTab === 'cgpa' ? 'white' : 'var(--text-muted)',
                boxShadow: activeTab === 'cgpa' ? '0 4px 6px -1px rgba(236, 72, 153, 0.3)' : 'none',
                minWidth: '160px'
              }}
            >
              CGPA Calculator
            </button>
          </div>
        </div>

        {/* Content Area */}
        <main className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {activeTab === 'sgpa' ? <SGPACalculator /> : <CGPACalculator />}
        </main>

        <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <p>© {new Date().getFullYear()} KTU Calculator. Designed for students.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
