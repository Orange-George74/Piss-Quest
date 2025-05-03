import React, { useState } from 'react';
import { useGameState } from '../../lib/stores/useGameState';
import { usePlayerState } from '../../lib/stores/usePlayerState';
import { CHARACTER_OPTIONS } from '../../lib/constants';
import { cn } from '../../lib/utils';
import { WeaponType } from '../../lib/types';

const CharacterCustomization: React.FC = () => {
  const { setGamePhase } = useGameState();
  const { 
    skinColor, 
    setSkinColor, 
    streamColor, 
    setStreamColor, 
    weaponType, 
    setWeaponType 
  } = usePlayerState();
  
  // Local state for preview
  const [previewSkin, setPreviewSkin] = useState(skinColor);
  const [previewStream, setPreviewStream] = useState(streamColor);
  const [previewWeapon, setPreviewWeapon] = useState<WeaponType>(weaponType);
  
  // Get selected weapon data
  const selectedWeapon = CHARACTER_OPTIONS.WEAPON_TYPES.find(w => w.id === previewWeapon);
  
  // Handle selection and save
  const handleSave = () => {
    setSkinColor(previewSkin);
    setStreamColor(previewStream);
    setWeaponType(previewWeapon);
    setGamePhase('menu');
  };
  
  // Render weapon images based on type
  const renderWeaponPreview = (type: WeaponType) => {
    switch (type) {
      case 'super_soaker':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Dark background for better contrast */}
            <div className="absolute inset-0 bg-black/60 rounded-lg"></div>
            <img 
              src="/images/weapons/super-soaker.png" 
              alt="Super Soaker"
              className="h-full object-contain relative z-10"
            />
          </div>
        );
      case 'grenade_launcher':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Dark background for better contrast */}
            <div className="absolute inset-0 bg-black/60 rounded-lg"></div>
            <img 
              src="/images/weapons/grenade-launcher.png" 
              alt="Grenade Launcher"
              className="h-full object-contain relative z-10"
            />
          </div>
        );
      case 'sniper':
        return (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Dark background for better contrast */}
            <div className="absolute inset-0 bg-black/60 rounded-lg"></div>
            <img 
              src="/images/weapons/sniper.png" 
              alt="Sniper"
              className="h-full object-contain relative z-10"
            />
          </div>
        );
      default:
        return null;
    }
  };
  
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white">
      <div className="max-w-xl w-full p-8 bg-black/50 rounded-lg backdrop-blur-sm">
        <h1 className="text-3xl font-bold mb-6 text-center">Character Customization</h1>
        
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-3">Weapon Type</h2>
          <div className="grid grid-cols-1 gap-4">
            {CHARACTER_OPTIONS.WEAPON_TYPES.map((option) => (
              <button
                key={option.id}
                onClick={() => setPreviewWeapon(option.id as WeaponType)}
                className={cn(
                  "p-4 rounded-lg transition-all flex items-center gap-4 relative",
                  previewWeapon === option.id ? "bg-blue-800/80 ring-2 ring-yellow-400" : "bg-black/30 hover:bg-blue-900/50"
                )}
              >
                <div className="w-20 h-20 rounded-lg bg-black/30 flex items-center justify-center">
                  <div className="w-16 h-16" style={{ position: 'relative' }}>
                    {renderWeaponPreview(option.id as WeaponType)}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{option.name}</h3>
                  <p className="text-sm text-gray-300">{option.description}</p>
                  <p className="text-xs mt-1 text-yellow-400">{option.specialAbility}</p>
                  
                  <div className="flex gap-3 mt-2">
                    <div className="text-xs">
                      Power: {option.stats.power}/10
                    </div>
                    <div className="text-xs">
                      Accuracy: {option.stats.accuracy}/10
                    </div>
                    <div className="text-xs">
                      Capacity: {option.stats.capacity}/10
                    </div>
                  </div>
                </div>
                {previewWeapon === option.id && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-400">
                    ✓
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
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
        
        <div className="mb-8">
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
            <div className="w-24 h-24 rounded-lg bg-gray-900/50 flex items-center justify-center">
              <div style={{ height: "96px", width: "96px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {renderWeaponPreview(previewWeapon)}
              </div>
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                <div className="w-1 h-6 bg-transparent overflow-hidden">
                  <div className="w-1 h-3 animate-ping" style={{ backgroundColor: previewStream }}></div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <p>Weapon: <span className="font-semibold">{selectedWeapon?.name}</span></p>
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
