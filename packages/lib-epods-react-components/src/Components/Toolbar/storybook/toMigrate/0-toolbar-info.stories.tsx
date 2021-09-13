import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';
import { Toolbar } from '../../../Toolbar';

export default {
	title: 'toMigrate/Toolbar',
	component: Toolbar,
};

storiesOf('Experimental/Toolbar', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
			inline: true,
			source: false,
			text: `
			<Toolbar>
				<ButtonGroup mode='checkbox'>
					<Button iconBefore='mode_edit'></Button>
					<Button iconBefore='search'></Button>
					<Button iconBefore='chat'></Button>
				</ButtonGroup>
			</Toolbar>
			`,
		},
	})
	.add('Toolbar', () => (
		<>
			<div style={{ padding: '0.8rem', marginTop: '0.8rem' }}>
				<Toolbar>
					<ButtonGroup mode={'checkbox'}>
						<Button>One</Button>
						<Button>Two</Button>
						<Button>Three</Button>
					</ButtonGroup>
					<ButtonGroup mode={'checkbox'} selected={[1]}>
						<Button iconBefore="mode_edit"></Button>
						<Button iconBefore="search"></Button>
						<Button iconBefore="chat"></Button>
					</ButtonGroup>
				</Toolbar>
			</div>
		</>
	));
