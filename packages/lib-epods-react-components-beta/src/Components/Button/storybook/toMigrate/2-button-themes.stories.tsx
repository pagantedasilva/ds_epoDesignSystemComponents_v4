import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button themes', () => (
	<>
		<Button>Primary</Button> <Button theme="secondary">Secondary</Button> <Button theme="tertiary">Tertiary</Button>{' '}
		<Button theme="toggle">Toggle</Button>
	</>
));
