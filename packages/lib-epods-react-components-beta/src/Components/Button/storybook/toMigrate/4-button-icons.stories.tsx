import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button icons', () => (
	<>
		<Button iconBefore="warning">Before</Button> 
		<Button iconAfter="check">After</Button>
		<Button iconBefore="edit" aria-label="action_name" title="action_name" />
	</>
));
