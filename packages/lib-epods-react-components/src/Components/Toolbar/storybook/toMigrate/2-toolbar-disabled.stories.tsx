import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';
import { Toolbar } from '../../../Toolbar';



export default {
	title: 'toMigrate/Toolbar',
	component: Toolbar,
};

storiesOf('Experimental/Toolbar', module).add('Toolbar disabled', () => (
	<>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio" disabled>
				<Button iconBefore="pause"></Button>
			</ButtonGroup>
		</Toolbar>
		<Toolbar>
			<ButtonGroup mode="radio">
				<Button iconBefore="location_on" disabled></Button>
				<Button iconBefore="album"></Button>
				<Button iconBefore="email"></Button>
			</ButtonGroup>
			<ButtonGroup mode="radio">
				<Button iconBefore="hdr_on"></Button>
				<Button iconBefore="hdr_off" disabled></Button>
			</ButtonGroup>
		</Toolbar>
	</>
));
