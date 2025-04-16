import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { CHARACTER_OPTIONS } from '../../lib/constants';
import { cn } from '../../lib/utils';

const CharacterCustomization: React.FC = () => {
  const { setGamePhase } = useGameState();
  const { skinColor, setSkinColor, streamColor, setStreamColor } = usePlayerState();
  
  // Local state for preview
  const [previewSkin, setPreviewSkin] = useState(skinColor);
  const [previewStream, setPreviewStream] = useState(streamColor);
  
  // Handle selection and save
  const handleSave = () => {
    setSkinColor(previewSkin);
    setStreamColor(previewStream);
    setGamePhase('menu');
  };
  
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white">
      <div className="max-w-xl w-full p-8 bg-black/50 rounded-lg backdrop-blur-sm">
        <h1 className="text-3xl font-bold mb-6 text-center">Character Customization</h1>
        
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Skin Color</h2>
          <div className="grid grid-cols-4 gap-3">
            {CHARACTER_OPTIONS.SKIN_COLORS.map((option) => (
              <button
                key={option.name}
                onClick={() => setPreviewSkin(option.color)}
                className={cn(
                  "h-16 rounded-lg transition-all",
                  previewSkin === option.color ? "ring-4 ring-yellow-400" : ""
                )}
                style={{ backgroundColor: option.color }}
              >
                <span className="sr-only">{option.name}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-3">Stream Color</h2>
          <div className="grid grid-cols-4 gap-3">
            {CHARACTER_OPTIONS.STREAM_COLORS.map((option) => (
              <button
                key={option.name}
                onClick={() => setPreviewStream(option.color)}
                className={cn(
                  "h-16 rounded-lg transition-all flex items-center justify-center",
                  previewStream === option.color ? "ring-4 ring-yellow-400" : ""
                )}
                style={{ backgroundColor: option.color }}
              >
                <span className="text-sm font-medium text-black">{option.name}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setGamePhase('menu')}
            className="py-3 px-6 bg-gray-600 hover:bg-gray-500 rounded-lg font-bold"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="py-3 px-8 bg-green-600 hover:bg-green-500 rounded-lg font-bold"
          >
            Save Changes
          </button>
        </div>
        
        <div className="mt-8 p-4 bg-black/30 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Character Preview</h3>
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-lg" style={{ backgroundColor: previewSkin }}>
              <div className="relative w-full h-full flex items-center justify-center">
                <div 
                  className="absolute bottom-0 w-4 h-6 rounded-t-full" 
                  style={{ backgroundColor: previewStream }}
                ></div>
              </div>
            </div>
            <div>
              <p>Skin: <span className="font-semibold">{CHARACTER_OPTIONS.SKIN_COLORS.find(c => c.color === previewSkin)?.name}</span></p>
              <p>Stream: <span className="font-semibold">{CHARACTER_OPTIONS.STREAM_COLORS.find(c => c.color === previewStream)?.name}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCustomization;
