import { useContext } from 'react';
import { FlexLayoutContext } from '../context/FlexLayoutContext';

export function useFlexLayoutState() {
    const context = useContext(FlexLayoutContext);

    if (context === undefined) {
        throw new Error('useFlexLayoutState must be used within a FlexLayoutProvider');
    }

    return context;
};
