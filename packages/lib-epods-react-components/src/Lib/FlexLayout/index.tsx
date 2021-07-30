import React from 'react';
import { Layout, TabNode } from 'flexlayout-react';
import { Button } from '../../Components/Button';
import { Wrapper, FlexLayoutContainer, FlexLayoutWrapper, LayoutWrapper } from './styles';
import { State, Action } from './types';
import { setInitialState } from './initialLayoutState';
import { FlexLayoutContext } from './utils/context/FlexLayoutContext';
import { useFlexLayoutState } from './utils/hooks/useFlexLayoutState';
import { WidgetContainer, WidgetHeader, WidgetBody, WidgetFooter } from './styles';

export function reducer(state: State, action: Action): State {
	switch (action.type) {
		case 'ADD_COMPONENT_INSTANCE': {
			const { instanceId, props } = action.payload;
			if (!props) {
				console.log('no props received');
				return state;
			}

			return {
				...state,
				instanceProps: {
					...state.instanceProps,
					[instanceId]: props,
				},
			};
		}
		// eslint-disable-next-line no-lone-blocks
		case 'DELETE_COMPONENT_INSTANCE': {
			console.log('state', state);

			return {
				...state,
				instanceProps: {
					...state.instanceProps,
				},
			};
		}
		default: {
			throw new Error(`Unhandled action type: ${JSON.stringify(action, null, 2)}`);
		}
	}
}

export const FlexLayoutProvider: React.FC<{
	componentMap: Record<string, unknown>;
}> = ({ componentMap, children }) => {
	// @ts-ignore
	const [state, dispatch] = React.useReducer(reducer, setInitialState(componentMap));
	console.log('components', componentMap);

	return (
		// @ts-ignore
		<FlexLayoutContext.Provider value={{ state, dispatch }}>{children}</FlexLayoutContext.Provider>
	);
};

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

	return (
		<Wrapper>
			<FlexLayoutContainer>
				<FlexLayoutWrapper>
					<LayoutWrapper>
						<WidgetContainer>
							<WidgetHeader>Widget header placeholder</WidgetHeader>
							<WidgetBody>
								<Layout
									model={state.model}
									factory={factory}
									icons={{
										maximize: <Button theme="bluebrand" size="large" iconBefore="zoom_out_map" />,
										restore: <Button theme="bluebrand" size="large" iconBefore="zoom_in" />,
										popout: <Button theme="bluebrand" size="large" iconBefore="open_in_new" />,
										close: <Button theme="bluebrand" size="large" iconBefore="clear" />,
										more: <Button theme="bluebrand" size="large" iconBefore="more_vert" />,
									}}
								/>
							</WidgetBody>
							<WidgetFooter>Widget footer placeholder</WidgetFooter>
						</WidgetContainer>
					</LayoutWrapper>
				</FlexLayoutWrapper>
			</FlexLayoutContainer>
		</Wrapper>
	);
};
