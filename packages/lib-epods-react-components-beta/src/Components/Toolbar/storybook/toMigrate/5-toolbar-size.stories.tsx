import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { ButtonGroup } from '../../../Button-group';
import { Toolbar } from '../../../Toolbar';

export default {
	title: 'toMigrate/Toolbar',
	component: Toolbar,
};

storiesOf('Experimental/Toolbar', module).add('Toolbar size', () => (
	<>
		<h3>Small size</h3>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="checkbox" selected={[1]} size="compact">
				<Button iconBefore="library_music"></Button>
				<Button iconBefore="landscape"></Button>
				<Button iconBefore="image"></Button>
			</ButtonGroup>
		</Toolbar>
		<br />
		<br />
		<h3>Default size</h3>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio" size="default">
				<Button iconBefore="zoom_in"></Button>
				<Button iconBefore="zoom_out"></Button>
			</ButtonGroup>
		</Toolbar>
		<br />
		<br />
		<h3>Large size</h3>
		<Toolbar spacing="mr-xs">
			<ButtonGroup mode="radio" size="large">
				<Button iconBefore="pause"></Button>
				<Button iconBefore="play_arrow"></Button>
				<Button iconBefore="stop"></Button>
			</ButtonGroup>
			<ButtonGroup mode="radio" size="large">
				<Button iconBefore="location_on"></Button>
				<Button iconBefore="album"></Button>
				<Button iconBefore="email"></Button>
			</ButtonGroup>
		</Toolbar>
	</>
));
