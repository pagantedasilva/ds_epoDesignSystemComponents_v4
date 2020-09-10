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
	.add('ButtonGroup Variant', () => (
		<StyletronProvider value={engine}>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<div>
					<h3>Checkbox variant</h3>
					<ButtonGroup mode="checkbox">
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode="checkbox">
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
				<div>
					<h3>Radio variant</h3>
					<ButtonGroup mode="radio">
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>{' '}
					<ButtonGroup mode="radio">
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</div>
			</div>
		</StyletronProvider>
	));
