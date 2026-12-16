import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakFrench } from '../utils/speech';

interface SpeakButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  onSpoken?: () => void;
  className?: string;
}

export function SpeakButton({
  text,
  label = 'Écouter',
  compact = false,
  onSpoken,
  className = '',
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpeaking(true);
    if (onSpoken) onSpoken();
    speakFrench(text, () => {
      setSpeaking(false);
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Écouter : ${text}`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
        compact ? 'min-h-[42px] px-3.5 py-2 text-base' : 'min-h-[46px] px-4 py-2.5 text-base'
      } ${
        speaking
          ? 'bg-indigo-600 text-white shadow-sm'
          : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100 border border-indigo-200'
      } ${className}`}
    >
      <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{speaking ? 'Lecture...' : label}</span>
    </button>
  );
}
