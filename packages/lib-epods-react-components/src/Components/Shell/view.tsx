import React, { lazy, Suspense, useState } from 'react';
import 'flexlayout-react/style/light.css';
import FlexLayout, { Model, TabNode } from 'flexlayout-react';
import { IJsonModel } from "flexlayout-react";
import { FlexLayoutContainer, FlexLayoutWrapper, ToolbarWrapper, LayoutWrapper } from './styles';
import layout from './layout.json';
import Toolbar from './Toolbar';
import { IDummyProps } from './types';

const Bar = lazy(() => import('./Bar'));
const Foo = lazy(() => import('./Foo'));

export const EpoShell: React.FC<IDummyProps> = ({}) => {
	const [model, setModel] = useState(FlexLayout.Model.fromJson(layout as IJsonModel));
	const [counter, setCounter] = useState(0);
	const [modelChange, setModelChange] = useState(0);

	const incrementor = () => {
		setCounter(state => state + 1);
	};

	const factory = (node: TabNode) => {
		switch (node.getComponent()) {
			case 'bar':
				return (
					<Suspense fallback={<div>Loading...</div>}>
						<Bar count={counter} incrementor={incrementor} />
					</Suspense>
				);
			case 'foo':
				return (
					<Suspense fallback={<div>Loading...</div>}>
						<Foo count={counter} incrementor={incrementor} />
					</Suspense>
				);
			default:
				return '';
		}
	};

	const onModelChange = (model: Model) => {
		setModelChange(state => state + 1);
		console.log(JSON.stringify(model.toJson().layout));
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
