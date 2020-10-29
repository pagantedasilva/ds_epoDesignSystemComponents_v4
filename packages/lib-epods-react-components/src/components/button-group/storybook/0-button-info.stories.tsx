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

storiesOf('Doc|Basics', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocButtonGroup],
			inline: true,
			source: false,
			text: `
	<ButtonGroup mode='checkbox' theme='large'>
		<Button iconBefore='edit'></Button>
		<Button iconBefore='search'></Button>
		<Button iconBefore='chat'></Button>
	</ButtonGroup>
			`,
		},
	})
	.add('ButtonGroup', () => (
		<StyletronProvider value={engine}>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<div>
					<h3>Base</h3>
					<div style={{ display: 'flex' }}>
						<ButtonGroup spacing="mr-xs">
							<Button>One</Button>
							<Button>Two</Button>
							<Button>Three</Button>
						</ButtonGroup>
						<ButtonGroup spacing="mr-xs">
							<Button iconBefore="edit"></Button>
							<Button iconBefore="search"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
					</div>
				</div>
				<div>
					<h3>Disabled</h3>
					<div style={{ display: 'flex' }}>
						<ButtonGroup spacing="mr-xs" disabled>
							<Button>One</Button>
							<Button>Two</Button>
							<Button>Three</Button>
						</ButtonGroup>
						<ButtonGroup disabled>
							<Button iconBefore="edit"></Button>
							<Button iconBefore="search"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
					</div>
				</div>
			</div>
		</StyletronProvider>
	));
