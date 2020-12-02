import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Toolbar } from '../';
import { ButtonGroup } from '../../Button-group';
import { Button } from '../../Button';
import { Provider as StyletronProvider } from 'styletron-react';

import { Client as Styletron } from 'styletron-engine-atomic';
import DocToolbar from '../doc';
export const engine = new Styletron({ prefix: 'epo-toolbar-' });

export default {
	title: 'Toolbar',
	component: Toolbar,
};

storiesOf('Doc|Basics', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocToolbar],
			inline: true,
			source: false,
			text: `
			<Toolbar>
				<ButtonGroup mode='checkbox'>
					<Button iconBefore='edit'></Button>
					<Button iconBefore='search'></Button>
					<Button iconBefore='chat'></Button>
				</ButtonGroup>
			</Toolbar>
			`,
		},
	})
	.add('Toolbar', () => (
		<StyletronProvider value={engine}>
			<div style={{ padding: '8px', marginTop: '8px' }}>
				<Toolbar>
					<ButtonGroup mode={'checkbox'}>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup mode={'checkbox'} selected={[1]}>
						<Button iconBefore="edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</Toolbar>
			</div>
		</StyletronProvider>
	));
