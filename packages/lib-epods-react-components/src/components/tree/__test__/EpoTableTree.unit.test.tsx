// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Button as EpoButton } from '../../button';
// import { TableTree as EpoTableTree } from '../index';
// import { Block } from 'baseui/block';
// import { Caption1 } from 'baseui/typography';
// import { Tag } from 'baseui/tag';

// const engine = new Styletron();

// const data = [
// 	{
// 		name: 'A 001',
// 		status: (
// 			<Block>
// 				<Caption1>Test Component</Caption1>
// 				<Tag closeable={false} variant="outlined" kind="positive">
// 					Running
// 				</Tag>
// 			</Block>
// 		),
// 		items: [
// 			{
// 				name: 'Aa 001',
// 				status: (
// 					<Block>
// 						<Caption1>Test Component</Caption1>
// 						<Tag closeable={false} variant="outlined" kind="negative">
// 							Running
// 						</Tag>
// 					</Block>
// 				),
// 				items: [],
// 			},
// 			{
// 				name: 'Aa 002',
// 				status: 'running',
// 				items: [
// 					{
// 						name: 'Aaa 001',
// 						status: (
// 							<Block>
// 								<Caption1>Test Component</Caption1>
// 								<Tag closeable={false} variant="outlined" kind="positive">
// 									Failed
// 								</Tag>
// 							</Block>
// 						),
// 						items: [],
// 					},
// 				],
// 			},
// 			{
// 				name: 'Aa 003',
// 				status: 'passed',
// 				items: [
// 					{
// 						name: 'Aaa 002',
// 						status: <EpoButton>Failed</EpoButton>,
// 						items: [],
// 					},
// 					{
// 						name: 'Aaa 003',
// 						status: 'running',
// 						items: [],
// 					},
// 				],
// 			},
// 		],
// 	},
// 	{
// 		name: 'Aa 003',
// 		status: 'passed',
// 		items: [],
// 	},
// ];

// describe('EpoTableTree', () => {
// 	it('should render a EpoTableTree and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoTableTree
// 					headers={{ items: ['name', 'status'], sizes: '200px 400px' }}
// 					data={data}
// 					overflowX="auto"
// 				/>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });
