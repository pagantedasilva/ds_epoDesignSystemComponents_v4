import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Toolbar, ButtonGroup, Button, Popover, EpoList, Icon } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
//import { host } from 'storybook-host';
import { Client as Styletron } from 'styletron-engine-atomic';
import { engine } from './0-toolbar-info.stories';
import { PLACEMENT } from 'baseui/popover';
import { select } from '@storybook/addon-knobs';
import { SplitButton } from '../view';

export default {
	title: 'Toolbar',
	component: Toolbar,
};

storiesOf('Basics/Toolbar', module).add('Toolbar base', () => (
	<StyletronProvider value={engine}>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="checkbox" selected={[1]}>
				<Button iconBefore="library_music"></Button>
				<Button iconBefore="landscape"></Button>
				<Button iconBefore="image"></Button>
			</ButtonGroup>
		</Toolbar>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio">
				<Button iconBefore="zoom_in"></Button>
				<Button iconBefore="zoom_out"></Button>
			</ButtonGroup>
		</Toolbar>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio">
				<Button iconBefore="pause"></Button>
				<Button iconBefore="play_arrow"></Button>
				<Button iconBefore="stop"></Button>
			</ButtonGroup>
			<ButtonGroup mode="radio">
				<Button iconBefore="location_on"></Button>
				<Button iconBefore="album"></Button>
				<Button iconBefore="email"></Button>
			</ButtonGroup>
		</Toolbar>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio">
				<Button iconBefore="hdr_on"></Button>
				<Button iconBefore="hdr_off"></Button>
			</ButtonGroup>
		</Toolbar>
	</StyletronProvider>
));
