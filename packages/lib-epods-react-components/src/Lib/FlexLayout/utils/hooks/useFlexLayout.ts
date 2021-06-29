import { Actions, DockLocation } from 'flexlayout-react';
import { UseFlexLayoutReturnValue } from '../../types';
import { useFlexLayoutState } from './useFlexLayoutState';

export default function useFlexLayout(): UseFlexLayoutReturnValue {
    const { state, dispatch } = useFlexLayoutState();

    return {
        addTab: config => {
            const Component = state.componentMap[config.component];
            if (!Component) {
                throw new Error('Component not in the store');
            }

            dispatch({ type: 'ADD_COMPONENT_INSTANCE', payload: { instanceId: config.id, props: config.props } });

            state.model.doAction(Actions.setActiveTabset('masterTabset'));
            const tabsetNode = state.model.getActiveTabset();

            if (tabsetNode) {
                state.model.doAction(Actions.addNode({
                    type: 'tab',
                    name: config.name,
                    component: config.component,
                    id: config.id,
                }, tabsetNode.getId(), DockLocation.CENTER, -1));
            }
        },
        deleteTab: id => {
            dispatch({ type: 'DELETE_COMPONENT_INSTANCE', payload: { instanceId: id } });

            console.log('id for delete', id)

            state.model.doAction(Actions.deleteTab(id));
        },
    };
}