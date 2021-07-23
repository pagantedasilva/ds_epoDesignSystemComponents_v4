import { Actions, DockLocation } from 'flexlayout-react';
import { FlexLayoutActionsType } from '../../types';
import { useFlexLayoutState } from './useFlexLayoutState';

export default function useFlexLayout(): FlexLayoutActionsType {
	const { state, dispatch } = useFlexLayoutState();

	return {
		addTab: config => {
			console.log(state.componentMap, 'state componentMap', config);

			const Component = state.componentMap[config.component];
			if (!Component) {
				throw new Error('Component not in the store');
			}

			dispatch({ type: 'ADD_COMPONENT_INSTANCE', payload: { instanceId: config.id, props: config.props } });

			state.model.doAction(Actions.setActiveTabset('masterTabset'));
			const tabsetNode = state.model.getActiveTabset();

			if (tabsetNode) {
				state.model.doAction(
					Actions.addNode(
						{
							type: 'tab',
							name: config.name,
							component: config.component,
							id: config.id,
						},
						tabsetNode.getId(),
						DockLocation.CENTER,
						-1,
					),
				);
			}
		},
		deleteTab: id => {
			dispatch({ type: 'DELETE_COMPONENT_INSTANCE', payload: { instanceId: id } });

			state.model.doAction(Actions.deleteTab(id));
		},
		getTabs: () => {
			const tabset = state.model.toJson().layout.children;
			return Array.isArray(tabset) ? tabset[0].children : [];
		},
		addTabSet: config => {
			const Component = state.componentMap[config.component];
			if (!Component) {
				throw new Error('Component not in the store');
			}

			dispatch({ type: 'ADD_COMPONENT_INSTANCE', payload: { instanceId: config.id, props: config.props } });

			console.log('before adding', state.model);

			state.model.doAction(Actions.setActiveTabset('masterTabset'));
			const tabsetNode = state.model.getActiveTabset();

			console.log('rowNode --->', state.model.getNodeById('rowMaster').getId());

			// if (tabsetNode) {
			// state.model.doAction(Actions.setActiveTabset(tabsetNode.getParent().getId()));
			console.log('hereee');

			// const result = state.model.doAction(
			// 	Actions.addNode(
			// 		{
			// 			type: 'tabset',
			// 			selected: 0,
			// 			children: [
			// 				{
			// 					type: 'tab',
			// 					name: 'FI',
			// 					component: config.component,
			// 				},
			// 			],
			// 		},
			// 		tabsetNode.getId(),
			// 		DockLocation.CENTER,
			// 		-1,
			// 	),
			// );

			// console.log('after adding', JSON.stringify(result.getModel().toJson(), null, 2));
			console.log('after adding', state.model);
			// }
		},
	};
}
