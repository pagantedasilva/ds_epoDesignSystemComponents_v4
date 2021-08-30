import { Model } from 'flexlayout-react';

export type State = {
	model: Model;
	componentMap: Record<string, any>;
	instanceProps: Record<string, object>;
};

type ADD_TAB_ACTION = {
	type: 'ADD_COMPONENT_INSTANCE';
	payload: { instanceId: string; props?: object };
};

type DELETE_TAB_ACTION = {
	type: 'DELETE_COMPONENT_INSTANCE';
	payload: { instanceId: string };
};

type GET_LIST_TABS_ACTION = {
	type: 'GET_COMPONENT_INSTANCES';
	payload: { instanceId: string };
};

export type Action = ADD_TAB_ACTION | DELETE_TAB_ACTION | GET_LIST_TABS_ACTION;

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

export type TabType = {
	id: string;
	type: string;
	name: string;
	component: string;
};

export type FlexLayoutActionsType = {
	addTab: (config: TabConfig) => void;
	deleteTab: (id: string) => void;
	getTabs: () => TabType[] | [];
	addTabSet: (config: TabConfig) => void;
};
