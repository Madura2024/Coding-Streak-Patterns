import React, { useState, useCallback } from 'react';

const GH_COLORS = [
  '#161b22', // level 0
  '#0e4429', // level 1
  '#006d32', // level 2
  '#26a641', // level 3
  '#39d353', // level 4
];

const Grid = ({ onUpdate }) => {
  const [grid, setGrid] = useState(
    Array(53).fill(null).map(() => Array(7).fill(0))
  );
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [isMouseDown, setIsMouseDown] = useState(false);

  const handleCellClick = (week, day) => {
    const newGrid = [...grid];
    newGrid[week] = [...newGrid[week]];
    newGrid[week][day] = newGrid[week][day] === selectedLevel ? 0 : selectedLevel;
    setGrid(newGrid);
    onUpdate(newGrid);
  };

  const handleMouseEnter = (week, day) => {
    if (isMouseDown) {
      const newGrid = [...grid];
      newGrid[week] = [...newGrid[week]];
      newGrid[week][day] = selectedLevel;
      setGrid(newGrid);
      onUpdate(newGrid);
    }
  };

  const clearGrid = () => {
    const newGrid = Array(53).fill(null).map(() => Array(7).fill(0));
    setGrid(newGrid);
    onUpdate(newGrid);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="flex gap-4 p-4 glass items-center mb-4">
        <span className="text-sm font-semibold mr-2">Intensity:</span>
        {GH_COLORS.map((color, i) => (
          <button
            key={i}
            onClick={() => setSelectedLevel(i)}
            className={`w-8 h-8 rounded-sm transition-all transform hover:scale-110 ${
              selectedLevel === i ? 'ring-2 ring-white scale-110 shadow-lg' : ''
            }`}
            style={{ backgroundColor: color }}
            title={`Level ${i}`}
          />
        ))}
        <div className="w-px h-6 bg-gray-700 mx-2" />
        <button 
          onClick={clearGrid}
          className="px-4 py-2 bg-red-900/40 hover:bg-red-900/60 rounded-lg text-sm transition-all"
        >
          Clear
        </button>
      </div>

      <div 
        className="flex gap-1 p-6 glass overflow-x-auto max-w-full"
        onMouseDown={() => setIsMouseDown(true)}
        onMouseUp={() => setIsMouseDown(false)}
        onMouseLeave={() => setIsMouseDown(false)}
      >
        {grid.map((week, weekIdx) => (
          <div key={weekIdx} className="flex flex-col gap-1">
            {week.map((level, dayIdx) => (
              <div
                key={dayIdx}
                onMouseDown={() => handleCellClick(weekIdx, dayIdx)}
                onMouseEnter={() => handleMouseEnter(weekIdx, dayIdx)}
                className="w-3.5 h-3.5 rounded-sm transition-colors cursor-crosshair"
                style={{ 
                  backgroundColor: GH_COLORS[level],
                  border: level === 0 ? '1px solid rgba(255,255,255,0.05)' : 'none'
                }}
              />
            ))}
          </div>
        ))}
      </div>
      
      <div className="flex gap-8 text-[10px] text-gray-500 mt-2 uppercase tracking-widest">
        <span>Jan</span>
        <span>Feb</span>
        <span>Mar</span>
        <span>Apr</span>
        <span>May</span>
        <span>Jun</span>
        <span>Jul</span>
        <span>Aug</span>
        <span>Sep</span>
        <span>Oct</span>
        <span>Nov</span>
        <span>Dec</span>
      </div>
    </div>
  );
};

export default Grid;
