import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';
import { Toolbar } from '../../../Toolbar';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Toolbar',
	component: Toolbar,
};

storiesOf('Basics/Toolbar', module).add('Toolbar labeled', () => (
	<StyletronProvider value={engine}>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio" labeled>
				<Button iconBefore="chat" label="Chat" />
			</ButtonGroup>
		</Toolbar>
		<Toolbar>
			<ButtonGroup mode="radio" labeled>
				<Button iconBefore="edit" label="Edit" />
				<Button iconBefore="search" label="Search" />
				<Button iconBefore="chat" label="Chat" />
			</ButtonGroup>
			<ButtonGroup mode="radio" labeled>
				<Button iconBefore="hdr_on" label="HDR ON"></Button>
				<Button iconBefore="hdr_off" label="HDR OFF"></Button>
			</ButtonGroup>
		</Toolbar>
	</StyletronProvider>
));
