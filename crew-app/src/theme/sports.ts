export type SportId = 'gym' | 'padel' | 'run' | 'tennis' | 'pingpong' | 'swim' | 'football' | 'yoga';

// How each sport is played in the app: this drives a different session and live screen per sport.
export type Mode = 'sets' | 'racket' | 'table' | 'match' | 'distance' | 'laps' | 'flow';

export type Sport = {
  id: SportId;
  label: string;
  colors: [string, string]; // tile gradient
  glow: string; // soft light spot on the tile
  ball: [string, string]; // flat ball used on cards and pickers
  glass: [string, string, string]; // the frosted gradient behind live cards and sessions
  wheel: string[]; // what you can pick tonight (the sport wheel on Tonight)
  mode: Mode;
  icon: string; // svg path, 24x24
  ink: string; // text colour on the glass gradient
};

const ICON = {
  dumbbell: 'M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11',
  racket: 'M14.5 4a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zM10.5 13.5L4 20',
  shoe: 'M3 16l1-6 4 1 3-3 3 4 7 2v3H3zM3 19h18',
  ball: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5 6c4 3 4 9 0 12M19 6c-4 3-4 9 0 12',
  paddle: 'M9 3a6 6 0 0 1 6 6c0 3-2 5-5 6l-5 5-2-2 5-5C7 12 3 11 3 9a6 6 0 0 1 6-6zM18 17a2 2 0 1 0 0 .1',
  wave: 'M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0',
  goal: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7l4 3-1.5 5h-5L8 10z',
  lotus: 'M12 20c-5 0-8-3-8-6 3 0 6 1 8 4 2-3 5-4 8-4 0 3-3 6-8 6zM12 18c-2-3-2-8 0-12 2 4 2 9 0 12z',
};

// Glass gradients follow the Motion kit: a cool steel blue for the gym, then a family per sport.
export const SPORTS: Record<SportId, Sport> = {
  gym: { id: 'gym', label: 'Gym', colors: ['#1B1E28', '#0B0B0F'], glow: 'rgba(46,91,255,0.75)', ball: ['#5A6070', '#12141A'],
    glass: ['#6F8FBA', '#A9BFD9', '#5E6F86'], wheel: ['Push', 'Pull', 'Legs', 'Full body', 'Cardio'], mode: 'sets', icon: ICON.dumbbell, ink: '#FFFFFF' },
  padel: { id: 'padel', label: 'Padel', colors: ['#2E5BFF', '#0F2A8A'], glow: 'rgba(198,244,50,0.55)', ball: ['#F6FFB0', '#8DB300'],
    glass: ['#2E5BFF', '#7FA0FF', '#1B2F8F'], wheel: ['Doubles', 'Americano', 'Mixed level', 'Training'], mode: 'racket', icon: ICON.racket, ink: '#FFFFFF' },
  run: { id: 'run', label: 'Run', colors: ['#FFB547', '#E8452C'], glow: 'rgba(255,255,255,0.45)', ball: ['#FFC79A', '#B33F00'],
    glass: ['#F2994A', '#FFD3A1', '#C2452D'], wheel: ['5K', 'Easy 3K', 'Intervals', '10K'], mode: 'distance', icon: ICON.shoe, ink: '#FFFFFF' },
  tennis: { id: 'tennis', label: 'Tennis', colors: ['#A8D61F', '#4E7A00'], glow: 'rgba(255,255,255,0.4)', ball: ['#DFFF8A', '#4E7A00'],
    glass: ['#9CC72A', '#DDF39A', '#4E7A00'], wheel: ['Singles', 'Doubles', 'Rally', 'Serve practice'], mode: 'racket', icon: ICON.ball, ink: '#0B0B0F' },
  pingpong: { id: 'pingpong', label: 'Ping pong', colors: ['#FF8FB1', '#C2185B'], glow: 'rgba(255,200,120,0.5)', ball: ['#FFFFFF', '#A9B3C7'],
    glass: ['#F27BA0', '#FFD0DE', '#A3194F'], wheel: ['Singles', 'Doubles', 'Round robin'], mode: 'table', icon: ICON.paddle, ink: '#FFFFFF' },
  swim: { id: 'swim', label: 'Swim', colors: ['#5BC8FF', '#1260B8'], glow: 'rgba(255,255,255,0.45)', ball: ['#BDEBFF', '#1260B8'],
    glass: ['#3FA9E8', '#BFE7FF', '#0F5AA8'], wheel: ['Laps', 'Freestyle', 'Technique'], mode: 'laps', icon: ICON.wave, ink: '#FFFFFF' },
  football: { id: 'football', label: 'Football', colors: ['#6E6A78', '#2A2730'], glow: 'rgba(255,255,255,0.35)', ball: ['#FFFFFF', '#9AA0AC'],
    glass: ['#3E8E5C', '#A8D9B6', '#1F4D33'], wheel: ['5-a-side', '7-a-side', 'Kickabout'], mode: 'match', icon: ICON.goal, ink: '#FFFFFF' },
  yoga: { id: 'yoga', label: 'Yoga', colors: ['#9D7BFF', '#4B2FC9'], glow: 'rgba(255,255,255,0.35)', ball: ['#D9CCFF', '#4B2FC9'],
    glass: ['#9C8BE0', '#E2DBFF', '#5B45B8'], wheel: ['Flow', 'Stretch', 'Breathwork'], mode: 'flow', icon: ICON.lotus, ink: '#FFFFFF' },
};

export const SPORT_LIST = Object.values(SPORTS);
