import { createContext, useContext, useReducer } from 'react';
import { getProgress, POINTS, TASKS } from '../constants/game';

const labels = {
  tap: 'Тап',
  doubleTap: 'Подвійний тап',
  longPress: 'Утримання',
  drag: 'Перетягування',
  flingLeft: 'Свайп вліво',
  flingRight: 'Свайп вправо',
  pinch: 'Масштабування',
  combo: 'Комбо',
};

const initialState = {
  score: 0,
  stats: { tap: 0, doubleTap: 0, longPress: 0, drag: 0, flingLeft: 0, flingRight: 0, pinch: 0, combo: 0 },
  lastAction: null,
  resetCount: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'action':
      return {
        ...state,
        score: state.score + action.points,
        stats: { ...state.stats, [action.kind]: state.stats[action.kind] + 1 },
        lastAction: `${labels[action.kind]} +${action.points}`,
      };
    case 'reset':
      return { ...initialState, resetCount: state.resetCount + 1 };
    default:
      return state;
  }
}

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const registerAction = (kind) => {
    const points = kind.startsWith('fling') ? 5 + Math.floor(Math.random() * 11) : POINTS[kind];
    dispatch({ type: 'action', kind, points });
  };

  const value = {
    ...state,
    completedCount: TASKS.filter((task) => getProgress(task, state.stats, state.score).done).length,
    registerAction,
    resetProgress: () => dispatch({ type: 'reset' }),
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export const useGame = () => useContext(GameContext);
