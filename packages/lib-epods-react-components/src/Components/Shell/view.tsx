import React, { lazy, Suspense, useState } from 'react';
import 'flexlayout-react/style/light.css';
import FlexLayout, { Model, TabNode } from 'flexlayout-react';
import { FlexLayoutContainer, FlexLayoutWrapper, ToolbarWrapper, LayoutWrapper } from './styles';
import layout from './layout.json';
import Toolbar from './Toolbar';
import { IDummyProps } from './types';

const TabOne = lazy(() => import('./TabOne'));
const TabTwo = lazy(() => import('./TabTwo'));

export const EpoShell: React.FC<IDummyProps> = ({}) => {
	const [model, setModel] = useState(FlexLayout.Model.fromJson(layout));
	const [counter, setCounter] = useState(0);
	const [modelChange, setModelChange] = useState(0);

	const incrementor = () => {
		setCounter(state => state + 1);
	};

	const factory = (node: TabNode) => {
		switch (node.getComponent()) {
			case 'tabOne':
				return (
					<Suspense fallback={<div>Loading...</div>}>
						<TabOne count={counter} incrementor={incrementor} node={node} />
					</Suspense>
				);
			case 'tabTwo':
				return (
					<Suspense fallback={<div>Loading...</div>}>
						<TabTwo count={counter} incrementor={incrementor} node={node} />
					</Suspense>
				);
			default:
				return '';
		}
	};

	const onModelChange = (model: Model) => {
		setModelChange(state => state + 1);
	};

	return (
		<FlexLayoutContainer>
			<FlexLayoutWrapper>
				<ToolbarWrapper>
					<Toolbar model={model} />
				</ToolbarWrapper>
				<LayoutWrapper>
					<FlexLayout.Layout
						model={model}
						factory={factory}
						onModelChange={onModelChange}
					></FlexLayout.Layout>
				</LayoutWrapper>
			</FlexLayoutWrapper>
		</FlexLayoutContainer>
	);
};
