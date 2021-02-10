import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button loading', () => (
	<>
		<Button isLoading={true}>Button</Button>
		<Button isLoading={true} aria-label="Loading" />
	</>
));
