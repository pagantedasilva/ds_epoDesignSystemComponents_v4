import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button sizes', () => (
	<>
		<Button spacing="mr-s">Primary</Button> 
		<Button spacing="mr-s" size="compact">Secondary</Button> 
		<Button size="large">Tertiary</Button>
	</>
));
