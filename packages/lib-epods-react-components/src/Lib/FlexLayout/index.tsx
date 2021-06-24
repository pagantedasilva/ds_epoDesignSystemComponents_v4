import React, { useState } from 'react';
import { IJsonModel } from 'flexlayout-react';
import FlexLayout, { Model, TabNode } from 'flexlayout-react';
import { Actions, DockLocation } from 'flexlayout-react';
import { Button } from '../../Components/Button';
import { MIcon } from '../../Components/Icon';
import { JsxElement } from 'typescript';
import { Wrapper, FlexLayoutContainer, FlexLayoutWrapper, LayoutWrapper } from './styles';

type State = {
	model: Model;
	componentMap: Record<string, any>;
	instanceProps: Record<string, object>;
};

type Action = { type: 'ADD_COMPONENT_INSTANCE'; payload: { instanceId: string; props?: object } };

function Foo() {
	return <div>Foo....</div>;
}

export function TabManagerDemo() {
	const [id, setId] = React.useState('');
	const { addTab } = useFlexLayout();

	return (
		<form
			onSubmit={event => {
				event.preventDefault();
				addTab({ component: 'detailView', name: `Tab-${id}`, id, props: { id } });
				setId('');
			}}
		>
			<input type="text" value={id} onChange={event => setId(event.target.value)} />
			<button type="submit">Add Tab</button>
		</form>
	);
}

function DetailView(props: { id: string }) {
	return (
		<div>
			Detial View
			<pre>{JSON.stringify(props, null, 2)}</pre>
		</div>
	);
}

export function reducer(state: State, action: Action): State {
	switch (action.type) {
		case 'ADD_COMPONENT_INSTANCE': {
			const { instanceId, props } = action.payload;
			if (!props) {
				console.log('no pprops received');
				return state;
			}
			debugger;
			return {
				...state,
				instanceProps: {
					...state.instanceProps,
					[instanceId]: props,
				},
			};
		}
		default: {
			throw new Error(`Unhandled action type: ${JSON.stringify(action, null, 2)}`);
		}
	}
}

export const RootComponent: React.FC = () => {
	const { addTab } = useFlexLayout();

	return (
		<div>
			<Button
				theme="primary"
				iconBefore="create"
				className="h-100 px-l border-0 rounded"
				onClick={() => {
					console.log('Header btn clicked');
					addTab({ component: 'detailView', name: `Tab-BTNTest`, id: 'test', props: {} });
				}}
			>
				Test btn
			</Button>
		</div>
	);
};

const initialState: State = {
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
		tabManager: TabManagerDemo,
		root: RootComponent,
	},
	instanceProps: {},
};

const FlexLayoutContext = React.createContext<{ state: State; dispatch: React.Dispatch<Action> } | undefined>(
	undefined,
);

export const FlexLayoutProvider: React.FC<{
	componentMap: Record<string, any>;
}> = ({ componentMap, children }) => {
	// @ts-ignore
	const [state, dispatch] = React.useReducer(reducer, initialState);

	return (
		// @ts-ignore
		<FlexLayoutContext.Provider value={{ state, dispatch }}>
			<h1>Shell</h1>

			{children}
		</FlexLayoutContext.Provider>
	);
};

export function useFlexLayoutState() {
	const context = React.useContext(FlexLayoutContext);

	if (context === undefined) {
		throw new Error('useFlexLayoutState must be used within a FlexLayoutProvider');
	}

	return context;
}

type BorderConfig = {
	id: string;
	Component: any;
};
type TabConfig = {
	id: string;
	component: string;
	name: string;
	props?: object;
};
type UseFlexLayoutReturnValue = {
	addTab: (config: TabConfig) => void;
	// addBorder: (config: BorderConfig) => void;
};

export function useFlexLayout(): UseFlexLayoutReturnValue {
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

export const FlexLayoutRenderer: React.FC = () => {
	const { state, dispatch } = useFlexLayoutState();

	const factory = (node: TabNode) => {
		const componentType = node.getComponent();
		const id = node.getId();

		const props = state.instanceProps[id] || {};

		if (!componentType) {
			return (
				<div>
					<p>No id passed to factory</p>
					<pre>{JSON.stringify(node, null, 2)}</pre>
				</div>
			);
		}
		const Match = state.componentMap[componentType];

		if (Match) {
			// const { Component, props } = match;
			// @ts-ignore
			return <Match {...props} />;
		}

		return <div>Component with id {componentType} not found in factory;</div>;
	};

	console.log('sstsate', state);

	return (
		<Wrapper>
			<RootComponent />
			<FlexLayoutContainer>
				<FlexLayoutWrapper>
					<LayoutWrapper>
						<FlexLayout.Layout
							model={state.model}
							factory={factory}
							icons={{
								close: <Button theme="secondary" size="compact" iconBefore="clear"></Button>,
								maximize: (
									<Button theme="secondary" size="compact">
										:)
									</Button>
								),
								restore: (
									<Button theme="secondary" size="compact">
										:(
									</Button>
								),
							}}
						></FlexLayout.Layout>
					</LayoutWrapper>
				</FlexLayoutWrapper>
			</FlexLayoutContainer>
		</Wrapper>
	);
};
