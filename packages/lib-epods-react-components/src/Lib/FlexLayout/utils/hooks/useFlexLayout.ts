import { Actions, DockLocation } from 'flexlayout-react';
import { UseFlexLayoutReturnValue } from '../../types';
import { useFlexLayoutState } from './useFlexLayoutState';

export default function useFlexLayout(): UseFlexLayoutReturnValue {
    const { state, dispatch } = useFlexLayoutState();

    return {
        addTab: config => {
            const Component = state.componentMap[config.component];
            if (!Component) {
                // return;
                throw new Error('Component not in the store');
            }

            dispatch({ type: 'ADD_COMPONENT_INSTANCE', payload: { instanceId: config.id, props: config.props } });

            // dispatch({ type: 'ADD_COMPONENT_TYPE', payload: config });
            state.model.doAction(
                Actions.addNode(
                    {
                        type: 'tab',
                        ...config,
                    },
                    'panelContainer',
                    DockLocation.RIGHT,
                    -1,
                ),
            );
        },
        // addBorder: config => {
        // 	dispatch({ type: 'ADD_COMPONENT_TO_FACTORY', payload: config });
        // },
    };
}