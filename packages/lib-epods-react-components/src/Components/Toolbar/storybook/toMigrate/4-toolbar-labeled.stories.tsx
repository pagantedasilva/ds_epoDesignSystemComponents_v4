import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';
import { Toolbar } from '../../../Toolbar';

export default {
	title: 'toMigrate/Toolbar',
	component: Toolbar,
};

storiesOf('Experimental/Toolbar', module).add('Toolbar labeled', () => (
	<>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio" labeled>
				<Button iconBefore="chat" text="Chat" />
			</ButtonGroup>
		</Toolbar>
		<Toolbar>
			<ButtonGroup mode="radio" labeled>
				<Button iconBefore="mode_edit" text="Edit" />
				<Button iconBefore="search" text="Search" />
				<Button iconBefore="chat" text="Chat" />
			</ButtonGroup>
			<ButtonGroup mode="radio" labeled>
				<Button iconBefore="hdr_on" text="HDR ON"></Button>
				<Button iconBefore="hdr_off" text="HDR OFF"></Button>
			</ButtonGroup>
		</Toolbar>
	</>
));
