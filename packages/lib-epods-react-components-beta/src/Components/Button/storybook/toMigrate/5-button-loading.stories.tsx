import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button loading', () => (
	<>
		<Button spacing="mr-s" isLoading={true}>
			Button
		</Button>
		<Button spacing="mr-s" isLoading={true} aria-label="Loading" />
	</>
));
