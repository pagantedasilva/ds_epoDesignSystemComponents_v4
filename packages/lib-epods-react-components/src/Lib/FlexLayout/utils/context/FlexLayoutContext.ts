import { createContext } from 'react';
import { State, Action } from '../../types';

export const FlexLayoutContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(
    undefined,
);
