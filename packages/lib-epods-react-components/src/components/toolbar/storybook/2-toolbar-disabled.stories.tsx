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

storiesOf('Basics/Toolbar', module).add('Toolbar disabled', () => (
	<StyletronProvider value={engine}>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio" disabled>
				<Button iconBefore="pause"></Button>
			</ButtonGroup>
		</Toolbar>
		<Toolbar>
			<ButtonGroup mode="radio">
				<Button iconBefore="location_on" disablded></Button>
				<Button iconBefore="album"></Button>
				<Button iconBefore="email"></Button>
			</ButtonGroup>
			<ButtonGroup mode="radio">
				<Button iconBefore="hdr_on"></Button>
				<Button iconBefore="hdr_off" disabled></Button>
			</ButtonGroup>
		</Toolbar>
	</StyletronProvider>
));
