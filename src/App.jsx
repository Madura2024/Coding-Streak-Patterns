import React, { useState } from 'react';
import Grid from './components/Grid';
import ScriptExporter from './components/ScriptExporter';
import './index.css';

function App() {
  const [gridData, setGridData] = useState(
    Array(53).fill(null).map(() => Array(7).fill(0))
  );

  return (
    <div className="min-h-screen flex flex-col items-center p-8 md:p-16">
      <header className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl md:text-7xl mb-4">
          <span className="title-gradient">Streak Painter</span>
        </h1>
        <p className="text-secondary text-lg max-w-2xl mx-auto">
          Design your GitHub contribution graph like a canvas.
          Paint your pattern, export the script, and watch your profile come to life.
        </p>
      </header>

      <main className="w-full max-w-6xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <Grid onUpdate={setGridData} />
        <div className="flex justify-center">
          <ScriptExporter grid={gridData} />
        </div>
      </main>

      <footer className="mt-auto pt-24 pb-8 text-secondary text-sm opacity-50">
        Built with ❤️ for the Developer Community
      </footer>
    </div>
  );
}

export default App;
