import { IJsonModel } from 'flexlayout-react';
import FlexLayout from 'flexlayout-react';
import { State } from './types';
import { DetailView } from './DetailView';
import { TabManager } from './TabManager';

const initialLayoutState: State = {
	model: FlexLayout.Model.fromJson({
		global: { tabEnableClose: true, splitterSize: 16, tabCloseType: 3, tabEnableFloat: true },
		borders: [],
		layout: {
			type: 'row',
			weight: 100,
			id: 'rowMaster',
			children: [
				// {
				// 	type: 'tabset',
				// 	weight: 50, // Not in pixels, but rather, a relative ratio between the children of the same parent.
				// 	selected: 0,
				// 	children: [
				// 		{
				// 			type: 'tab',
				// 			name: 'FX',
				// 			component: 'grid',
				// 		},
				// 	],
				// },
			],
		},
	} as IJsonModel),
	componentMap: {},
	instanceProps: {},
};

export const setInitialState = (componentMap: Record<string, unknown>) => {
	return {
		...initialLayoutState,
		componentMap,
	};
};
