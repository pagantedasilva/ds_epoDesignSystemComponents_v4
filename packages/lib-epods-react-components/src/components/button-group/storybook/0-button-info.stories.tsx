import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../..';
import { EpoButton as Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import DocButtonGroup from '../doc';
export const engine = new Styletron({ prefix: 'epo-button-group-' });

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('Basics/ButtonGroup', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocButtonGroup],
			inline: true,
			source: false,
			text: `
			export const Demo = () => {
				return (
					<ButtonGroup mode={'checkbox'}>
						<Button theme="secondary" iconBefore="edit"></Button>
						<Button theme="secondary" iconBefore="search"></Button>
						<Button theme="secondary" iconBefore="chat"></Button>
					</ButtonGroup>
				);
			};`,
		},
	})
	.add('ButtonGroup Info', () => (
		<StyletronProvider value={engine}>
			<div style={{ marginLeft: '40px' }}>
				<ButtonGroup mode={'checkbox'}>
					<Button theme="secondary" iconBefore="edit"></Button>
					<Button theme="secondary" iconBefore="search"></Button>
					<Button theme="secondary" iconBefore="chat"></Button>
				</ButtonGroup>
			</div>
		</StyletronProvider>
	));
