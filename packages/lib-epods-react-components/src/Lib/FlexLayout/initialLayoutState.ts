import { IJsonModel } from 'flexlayout-react';
import FlexLayout from 'flexlayout-react';
import { State } from './types';
import { DetailView } from './DetailView';
import { TabManager } from './TabManager';
import { OuterComponent } from './OuterComponent';

export const initialLayoutState: State = {
    model: FlexLayout.Model.fromJson({
        global: { tabEnableClose: true, splitterSize: 16, tabCloseType: 3, tabEnableFloat: true },
        tabset: { height: 40, name: 'NAME TAB' },
        borders: [],
        layout: {
            type: 'row',
            weight: 100,
            children: [
                {
                    type: 'tabset',
                    weight: 50,
                    tabStripHeight: 42,
                    selected: 0,
                    id: 'panelContainer',
                    children: [
                        {
                            type: 'tab',
                            id: 'manager',
                            name: 'Tab Manager',
                            component: 'tabManager',
                        },
                    ],
                },
            ],
        },
    } as IJsonModel),
    componentMap: {
        detailView: DetailView,
        tabManager: TabManager,
        root: OuterComponent,
    },
    instanceProps: {},
};