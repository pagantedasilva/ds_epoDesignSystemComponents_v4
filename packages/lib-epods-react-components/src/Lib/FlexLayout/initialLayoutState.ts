import { IJsonModel } from 'flexlayout-react';
import FlexLayout from 'flexlayout-react';
import { State } from './types';
import { DetailView } from './DetailView';
import { TabManager } from './TabManager';
import { Widget } from './Widget';
import './styles.scss';

export const initialLayoutState: State = {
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
			children: [],
		},
	} as IJsonModel),
	componentMap: {
		detailView: DetailView,
		tabManager: TabManager,
		widget: Widget,
	},
	instanceProps: {},
};
