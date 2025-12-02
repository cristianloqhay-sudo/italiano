import React, { useState } from 'react';
import { VocabItem } from '../types';
import { RotateCw } from 'lucide-react';

interface FlipCardProps {
  item: VocabItem;
}

export const FlipCard: React.FC<FlipCardProps> = ({ item }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const borderColor = item.border ? 'border-gray-300' : 'border-gray-200';
  const bgColorStyle = item.color ? { backgroundColor: item.color } : {};
  const textColorClass = item.color && item.text === 'white' ? 'text-white' : 'text-gray-900';
  const subTextColorClass = item.color && item.text === 'white' ? 'text-white/80' : 'text-gray-600';

  return (
    <div 
      className="group h-56 w-full cursor-pointer perspective-1000"
      onClick={handleFlip}
    >
      <div className={`relative h-full w-full text-center transition-transform duration-500 transform-style-3d shadow-lg rounded-xl border ${borderColor} ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front */}
        <div 
          className={`absolute inset-0 flex flex-col items-center justify-center backface-hidden rounded-xl ${!item.color ? 'bg-white' : ''}`}
          style={bgColorStyle}
        >
          {item.icon && <div className="text-4xl mb-2">{item.icon}</div>}
          <h3 className={`text-2xl font-bold ${textColorClass}`}>{item.it}</h3>
          <p className={`text-sm font-semibold mt-1 ${subTextColorClass}`}>{item.es}</p>
          <p className="font-mono text-xs mt-1 text-[#D4A373] uppercase">[{item.pron}]</p>
          
          <div className="absolute bottom-4">
            <span className="bg-[#3A5A40] text-white text-xs px-3 py-1 rounded-full shadow-md font-medium">
              Ver Frase
            </span>
          </div>
          <div className="absolute bottom-3 right-3 text-gray-300/50">
            <RotateCw className="w-5 h-5" />
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex flex-col items-center justify-center backface-hidden rotate-y-180 bg-[#3A5A40] text-white rounded-xl p-4">
          <p className="text-xs uppercase tracking-widest text-[#A3B18A] mb-1 font-bold">Frase de Ejemplo</p>
          <p className="text-base italic mb-2 font-light text-center leading-relaxed">"{item.fraseIt || item.context}"</p>
          
          <p className="font-mono text-xs mt-1 text-[#D4A373] uppercase">[{item.frasePron || 'Pronunciación no disponible'}]</p>
          
          <p className="text-xs uppercase tracking-widest text-[#A3B18A] mt-3 mb-1 font-bold">(Español)</p>
          <p className="text-sm font-semibold text-[#FACC15] text-center leading-tight">"{item.fraseEs || item.context}"</p>
        </div>
      </div>
    </div>
  );
};