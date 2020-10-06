import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Toolbar, ButtonGroup, Button, Popover, EpoList, Icon, Slider, ITooltip } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-toolbar-info.stories';
import { SplitButton } from '../view';

export default {
	title: 'Toolbar',
	component: Toolbar,
};
const tooltip0: ITooltip = {
	content: 'Edit',
	position: 'bottom',
};
const tooltip1: ITooltip = {
	content: 'HDR on',
	position: 'bottom',
};
const tooltip2: ITooltip = {
	content: 'HDR off',
	position: 'auto',
};
storiesOf('Basics/Toolbar', module).add('Toolbar Tooltip', () => (
	<StyletronProvider value={engine}>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio">
				<Button iconBefore="edit" tooltip={tooltip0}></Button>
			</ButtonGroup>
		</Toolbar>
		<Toolbar>
			<ButtonGroup mode="radio">
				<Button iconBefore="hdr_on" tooltip={tooltip1}></Button>
				<Button iconBefore="hdr_off" tooltip={tooltip2}></Button>
				<Button iconBefore="edit" tooltip={tooltip2}></Button>
			</ButtonGroup>
			<ButtonGroup mode="radio">
				<Button iconBefore="hdr_on" tooltip={tooltip1}></Button>
				<Button iconBefore="hdr_off" tooltip={tooltip2}></Button>
				<Button iconBefore="edit" tooltip={tooltip2}></Button>
			</ButtonGroup>
		</Toolbar>
	</StyletronProvider>
));
