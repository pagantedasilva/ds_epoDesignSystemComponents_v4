import { IJsonModel } from 'flexlayout-react';
import FlexLayout from 'flexlayout-react';
import { State } from './types';
import { DetailView } from './DetailView';
import { TabManager } from './TabManager';

export const initialLayoutState: State = {
    model: FlexLayout.Model.fromJson({
        global: { tabEnableClose: true, splitterSize: 16, tabCloseType: 3, tabEnableFloat: true },
        borders: [],
        layout: {
            type: 'row',
            weight: 100,
            id: 'rowMaster',
            children: [],
        },
    } as IJsonModel),
    componentMap: {
        detailView: DetailView,
        tabManager: TabManager,
    },
    instanceProps: {},
};
