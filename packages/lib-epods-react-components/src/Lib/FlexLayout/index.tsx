import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Layout, Model, TabNode, TabSetNode, Actions, Node as FLNode } from 'flexlayout-react';
import { Button } from '../../Components/Button';
// import { analyseModel, stackZAxis, IAnalyzedModel, stackYAxis, migrateModel, cloneModel } from './utils/FlexModelUtils';
import { Wrapper, FlexLayoutContainer, FlexLayoutWrapper, LayoutWrapper } from './styles';
import { State, Action } from './types';
import { setInitialState } from './initialLayoutState';
import { FlexLayoutContext } from './utils/context/FlexLayoutContext';
import { useFlexLayoutState } from './utils/hooks/useFlexLayoutState';
import useMedia from './utils/hooks/useMediaQuery';
import { WidgetContainer, WidgetHeader, StyledSelect, WidgetBody, WidgetFooter } from './styles';

export function reducer(state: State, action: Action): State {
	switch (action.type) {
		case 'ADD_COMPONENT_INSTANCE': {
			const { instanceId, props } = action.payload;
			if (!props) {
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

	return (
		// @ts-ignore
		<FlexLayoutContext.Provider value={{ state, dispatch }}>{children}</FlexLayoutContext.Provider>
	);
};

// var json: IJsonModel = {
// 	global: {
// 		rootOrientationVertical: false,
// 	}, // {tabSetEnableTabStrip:false}, // to have just splitters
// 	layout: {
// 		type: 'row',
// 		weight: 100,
// 		children: [
// 			{
// 				type: 'tabset',
// 				weight: 50,
// 				selected: 0,
// 				children: [
// 					{
// 						type: 'tab',
// 						name: 'Things to try',
// 						component: 'text',
// 						config: {
// 							text:
// 								'<ul><li>drag tabs</li><li>drag splitters</li><li>double click on tab to rename</li><li>double click on tabstrip to maximize</li><li>use the Add button to add another tab</li></ul>',
// 							minWidth: 510,
// 							minHeight: 350,
// 						},
// 					},
// 				],
// 			},

// 			{
// 				type: 'tabset',
// 				weight: 50,
// 				selected: 0,
// 				children: [
// 					{
// 						type: 'tab',
// 						name: 'two',
// 						component: 'text',
// 						config: {
// 							text: '<div>Tab two content</div>',
// 							minWidth: 510,
// 							minHeight: 350,
// 						},
// 					},
// 				],
// 			},
// 			{
// 				type: 'tabset',
// 				weight: 50,
// 				selected: 0,
// 				children: [
// 					{
// 						type: 'tab',
// 						name: 'three',
// 						component: 'text',
// 						config: {
// 							text: '<div>Tab three content</div>',
// 							minWidth: 510,
// 							minHeight: 350,
// 						},
// 					},
// 				],
// 			},
// 		],
// 	},
// };

// const templateModel = analyseModel(Model.fromJson(json), true);

export const FlexLayoutRenderer: React.FC = () => {
	const { state } = useFlexLayoutState();

	// const templateModel = analyseModel(Model.fromJson(state), true);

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
							{/* <StyledSelect value={stackStrategy} onChange={changeStrategy}>
								<option value="X">X axis</option>
								<option value="Y">Y axis</option>
								<option value="Z">Z axis</option>
							</StyledSelect> */}
							<WidgetBody>
								{/* {currentModel && ( */}
								<Layout
									// ref={layoutRef}
									// onAction={interceptAction}
									// onModelChange={modelChanged}
									// model={currentModel.model}
									model={state.model}
									factory={factory}
									// model={currentModel.model}
									// factory={factory}
									icons={{
										maximize: <Button theme="toggle" size="large" iconBefore="zoom_out_map" />,
										restore: <Button theme="toggle" size="large" iconBefore="zoom_in" />,
										popout: <Button theme="toggle" size="large" iconBefore="open_in_new" />,
										close: <Button theme="toggle" size="large" iconBefore="clear" />,
										more: <Button theme="toggle" size="large" iconBefore="more_vert" />,
									}}
								/>
								{/* )} */}
							</WidgetBody>
							<WidgetFooter>Widget footer placeholder</WidgetFooter>
						</WidgetContainer>
						{/* <FlexLayout.Layout  // TODO: review v3.0 @Joao
							model={state.model}
							factory={factory}
							icons={{
								maximize: <Button theme="toggle" size="large" iconBefore="zoom_out_map" />,
								restore: <Button theme="toggle" size="large" iconBefore="zoom_in" />,
								popout: <Button theme="toggle" size="large" iconBefore="open_in_new" />,
								close: <Button theme="toggle" size="large" iconBefore="close" />,
								more: <Button theme="toggle" size="large" iconBefore="more_vert" />,
							}}
						></FlexLayout.Layout> */}
					</LayoutWrapper>
				</FlexLayoutWrapper>
			</FlexLayoutContainer>
		</Wrapper>
	);
};
