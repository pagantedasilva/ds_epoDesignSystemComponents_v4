import React, { lazy, Suspense, useState } from 'react';
import 'flexlayout-react/style/light.css';
import FlexLayout, { Model, TabNode } from 'flexlayout-react';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { IJsonModel } from 'flexlayout-react';
import { FlexLayoutContainer, FlexLayoutWrapper, ToolbarWrapper, LayoutWrapper } from './styles';
import layout from './layout.json';
import Toolbar from './Toolbar';
import { IDummyProps } from './types';
import { FlexLayoutProvider } from 'src/Lib/FlexLayout';

const TabOne = lazy(() => import('./TabOne'));
const TabTwo = lazy(() => import('./TabTwo'));

// function Foo() {

// }

// export const EpoShell2: React.FC = () => {
// 	return (
// 		<FlexLayoutProvider>

// 		</FlexLayoutProvider>
// 	)
// }

export const EpoShell: React.FC<IDummyProps> = ({}) => {
	const [model, setModel] = useState(FlexLayout.Model.fromJson(layout as IJsonModel));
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

	const createCustomButton = () => {
		return (
			<MIcon
				tabindex={0}
				icon="info"
				style={{ marginRight: '6px', color: 'var(--epods--color-bluegrey-600)' }}
			></MIcon>
		);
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
						iconFactory={createCustomButton}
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
	);
};
