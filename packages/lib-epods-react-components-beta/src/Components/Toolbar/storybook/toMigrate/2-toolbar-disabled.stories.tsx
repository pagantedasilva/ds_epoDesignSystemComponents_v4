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
