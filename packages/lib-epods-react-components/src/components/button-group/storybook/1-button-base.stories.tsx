import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../..';
import { Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Demo, Demo2 } from './story-components';
export const engine = new Styletron({ prefix: 'epo-button-group-' });

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ButtonGroup', module)
	.addParameters({
		info: { disable: false, propTables: [ButtonGroup], inline: false },
	})
	.add('ButtonGroup Base', () => (
		<StyletronProvider value={engine}>
			<ButtonGroup>
				<Button>Onea</Button>
				<Button>Two</Button>
				<Button>Three</Button>
			</ButtonGroup>{' '}
			<ButtonGroup>
				<Button theme="secondary" iconBefore="edit"></Button>
				<Button theme="secondary" iconBefore="search"></Button>
				<Button theme="secondary" iconBefore="chat"></Button>
			</ButtonGroup>{' '}
			<ButtonGroup>
				<Button theme="tertiary" iconBefore="edit"></Button>
				<Button theme="tertiary" iconBefore="search"></Button>
				<Button theme="tertiary" iconBefore="chat"></Button>
			</ButtonGroup>{' '}
			<ButtonGroup>
				<Button theme="minimal" iconBefore="edit"></Button>
				<Button theme="minimal" iconBefore="search"></Button>
				<Button theme="minimal" iconBefore="chat"></Button>
			</ButtonGroup>
			<div style={{backgroundColor: '#f2f2f2', padding: '8px'}}>
				<Demo />
			</div>
			<div style={{backgroundColor: '#f2f2f2', padding: '8px'}}>
				<Demo2 />
			</div>
		</StyletronProvider>
	));
