import * as THREE from 'three';

// Control mapping for keyboard
export const CONTROLS = [
  { name: 'shoot', keys: ['Space', 'MouseLeft'] },
  { name: 'restart', keys: ['KeyR'] },
  { name: 'menu', keys: ['Escape'] },
];

// Game constants
export const GAME_CONSTANTS = {
  TOTAL_SQUIRTS: 5, // Reduced to just 5 squirts per game for simplicity
  REFILL_TIME: 5, // seconds
  MAX_SCORE: 1000,
  BULLSEYE_SCORE: 100, // Bullseye center score
  INNER_RING_SCORE: 75, // Inner ring score
  MIDDLE_RING_SCORE: 50, // Middle ring score
  OUTER_RING_SCORE: 25, // Outer ring score
  MISS_SCORE: 0, // Miss score (outside target)
  BONUS_SCORE: 200, // Bonus score
  BONUS_SPAWN_CHANCE: 0.3, // 30% chance per refill
  BONUS_DURATION: 3, // seconds
  PROJECTILE_SPEED: 0.5,
  PROJECTILE_SIZE: 0.03,
  PROJECTILE_COLOR: new THREE.Color(0xF9F6EE),
  TARGET_SIZE: 0.3,
  BULLSEYE_SIZE: 0.1,
  // Special sizes for different weapons
  WEAPON_SPLASH_SIZES: {
    super_soaker: 40, // Medium
    grenade_launcher: 60, // Large
    sniper: 25, // Small
  }
};

// Sway effect constants - extremely exaggerated for visible drunk effect
export const SWAY_CONSTANTS = {
  BASE_SWAY_SPEED: 1.5,      // Start with faster movement
  MAX_SWAY_SPEED: 6.0,       // Maximum speed is extreme
  BASE_SWAY_AMPLITUDE: 0.2,  // Start with significant sway
  MAX_SWAY_AMPLITUDE: 1.0,   // Maximum amplitude is very large
  SWAY_PROGRESSION_RATE: 0.1, // Progression rate is faster
  DRUNKENNESS_RATE: 0.08,    // Drunkenness increases more rapidly
};

// Game phase types
export type GamePhase = 'menu' | 'character_selection' | 'playing' | 'game_over';

// Score titles based on score
export const SCORE_TITLES = [
  { minScore: 0, title: "Peeing Rookie", message: "Did you even try to aim?" },
  { minScore: 200, title: "Potty Trainee", message: "Not bad, but my grandma can aim better!" },
  { minScore: 400, title: "Adequate Aim", message: "The janitor won't hate you... much." },
  { minScore: 600, title: "Piss-Our Prodigy", message: "Your aim is becoming legendary!" },
  { minScore: 800, title: "Golden Stream Master", message: "You've mastered the art of the aim!" },
  { minScore: 950, title: "Urinal GOAT", message: "You should compete professionally!" },
];

// Character customization options
export const CHARACTER_OPTIONS = {
  SKIN_COLORS: [
    { name: "Light", color: "#FFD6B0" },
    { name: "Medium", color: "#E8B282" },
    { name: "Tan", color: "#C68642" },
    { name: "Dark", color: "#705038" },
  ],
  STREAM_COLORS: [
    { name: "Normal", color: "#F9F6EE" },
    { name: "Dehydrated", color: "#E5BE01" },
    { name: "Healthy", color: "#FFE87C" },
    { name: "Radioactive", color: "#39FF14" },
  ],
  WEAPON_TYPES: [
    { 
      id: "super_soaker",
      name: "The Super Soaker",
      description: "The Classic White Male Penis",
      baseColor: "#FFD6B0", // Pale pink/beige
      shape: "average",  // Average length, slightly thicker
      specialAbility: "Balanced stream with good accuracy",
      stats: {
        power: 7,
        accuracy: 8,
        capacity: 7
      }
    },
    { 
      id: "grenade_launcher",
      name: "The Grenade Launcher", 
      description: "The Black Male Penis",
      baseColor: "#5C4033", // Dark brown
      shape: "large",  // Large, thick, and muscular
      specialAbility: "High power splash damage",
      stats: {
        power: 10,
        accuracy: 6,
        capacity: 9
      }
    },
    { 
      id: "sniper",
      name: "The Sniper", 
      description: "The Yellow Slim Penis",
      baseColor: "#FFEA00", // Bright yellow
      shape: "slim",  // Very thin and long, like a sniper rifle
      specialAbility: "Pinpoint accuracy, smaller spread",
      stats: {
        power: 6,
        accuracy: 10,
        capacity: 5
      }
    }
  ]
};

// Room layout
export const ROOM_LAYOUT = {
  WALL_HEIGHT: 3,
  ROOM_WIDTH: 5,
  ROOM_DEPTH: 5,
  URINAL_POSITION: new THREE.Vector3(0, 1.0, -1.2), // Moved closer and lower
  FLOOR_COLOR: '#a9a9a9',
  WALL_COLOR: '#d3d3d3',
};
