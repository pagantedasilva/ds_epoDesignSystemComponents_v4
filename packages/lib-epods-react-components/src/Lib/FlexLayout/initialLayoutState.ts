//import { IJsonModel } from 'flexlayout-react';
import FlexLayout from 'flexlayout-react';
import { State } from './types';
import './styles.scss';

const initialLayoutState: State = {
	model: FlexLayout.Model.fromJson({
		global: {
			tabEnableClose: false,
			splitterSize: 16,
			tabCloseType: 3,
			tabEnableFloat: true,
			tabSetTabStripHeight: 62,
		},
		borders: [],
		layout: {
			type: 'row',
			weight: 100,
			id: 'rowMaster',
			children: [],
		},
		//	} as IJsonModel), TODO: CHECK
	} as any),
	componentMap: {},
	instanceProps: {},
	// activeTabset: undefined,
	// prioTabset: undefined,
};

export const setInitialState = (componentMap: Record<string, unknown>) => {
	return {
		...initialLayoutState,
		componentMap,
	};
};
