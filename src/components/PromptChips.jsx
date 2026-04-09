import React from 'react';

const SUGGESTIONS = [
  { label: '🚀 Tell me a fun fact', text: 'Tell me a fun fact about space.' },
  { label: '🎨 Generate a Cyberpunk city', text: 'Generate a vibrant cyberpunk city at night with neon lights.', isImage: true },
  { label: '💡 Help me brainstorm', text: 'I need to brainstorm 5 app ideas for AI.' },
  { label: '🖼️ Surrealist landscape', text: 'Generate a surrealist landscape with floating islands and purple skies.', isImage: true },
];

const PromptChips = ({ onSelect }) => {
  return (
    <div className="prompt-chips-container">
      {SUGGESTIONS.map((chip, index) => (
        <button
          key={index}
          className="prompt-chip"
          onClick={() => onSelect(chip.text, chip.isImage)}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
};

export default PromptChips;