export type SportId = 'gym' | 'padel' | 'run' | 'tennis' | 'pingpong' | 'swim' | 'football' | 'yoga';

export type Sport = {
  id: SportId;
  label: string;
  colors: [string, string]; // tile gradient
  glow: string; // soft light spot on the tile
  ball: [string, string]; // flat ball used on cards and pickers
};

// Tile gradients follow Refined v3.
export const SPORTS: Record<SportId, Sport> = {
  gym: { id: 'gym', label: 'Gym', colors: ['#1B1E28', '#0B0B0F'], glow: 'rgba(46,91,255,0.75)', ball: ['#5A6070', '#12141A'] },
  padel: { id: 'padel', label: 'Padel', colors: ['#2E5BFF', '#0F2A8A'], glow: 'rgba(198,244,50,0.55)', ball: ['#F6FFB0', '#8DB300'] },
  run: { id: 'run', label: 'Run', colors: ['#FFB547', '#E8452C'], glow: 'rgba(255,255,255,0.45)', ball: ['#FFC79A', '#B33F00'] },
  tennis: { id: 'tennis', label: 'Tennis', colors: ['#A8D61F', '#4E7A00'], glow: 'rgba(255,255,255,0.4)', ball: ['#DFFF8A', '#4E7A00'] },
  pingpong: { id: 'pingpong', label: 'Ping pong', colors: ['#FF8FB1', '#C2185B'], glow: 'rgba(255,200,120,0.5)', ball: ['#FFFFFF', '#A9B3C7'] },
  swim: { id: 'swim', label: 'Swim', colors: ['#5BC8FF', '#1260B8'], glow: 'rgba(255,255,255,0.45)', ball: ['#BDEBFF', '#1260B8'] },
  football: { id: 'football', label: 'Football', colors: ['#6E6A78', '#2A2730'], glow: 'rgba(255,255,255,0.35)', ball: ['#FFFFFF', '#9AA0AC'] },
  yoga: { id: 'yoga', label: 'Yoga', colors: ['#9D7BFF', '#4B2FC9'], glow: 'rgba(255,255,255,0.35)', ball: ['#D9CCFF', '#4B2FC9'] },
};

export const SPORT_LIST = Object.values(SPORTS);
