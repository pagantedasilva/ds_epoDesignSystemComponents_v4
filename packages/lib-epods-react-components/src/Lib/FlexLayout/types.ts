import { Model } from 'flexlayout-react';

export type State = {
    model: Model;
    componentMap: Record<string, any>;
    instanceProps: Record<string, object>;
};

export type Action = { type: 'ADD_COMPONENT_INSTANCE'; payload: { instanceId: string; props?: object } };

export type BorderConfig = {
    id: string;
    Component: any;
};
export type TabConfig = {
    id: string;
    component: string;
    name: string;
    props?: object;
};
export type UseFlexLayoutReturnValue = {
    addTab: (config: TabConfig) => void;
    // addBorder: (config: BorderConfig) => void;
};
