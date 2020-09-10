import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { ButtonGroup } from '../../..';
import { EpoButton as Button } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-button-info.stories';

export default {
	title: 'ButtonGroup',
	component: ButtonGroup,
};

storiesOf('ButtonGroup', module)
	.addParameters({
		info: { disable: false, propTables: [ButtonGroup], inline: false },
	})
	.add('ButtonGroup Sizes', () => (
		<StyletronProvider value={engine}>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<div>
					<h3>Size variants</h3>
					<h4>Default size</h4>
					<ButtonGroup mode={'checkbox'}>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'} selected={[1]}>
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
				<div>
					<h4>Mini</h4>
					<ButtonGroup mode={'checkbox'} theme="small">
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'} theme="small">
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
				<div>
					<h4>Large</h4>
					<ButtonGroup mode={'checkbox'} theme="large">
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode={'checkbox'} theme="large">
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
		</StyletronProvider>
	));
