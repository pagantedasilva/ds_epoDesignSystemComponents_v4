import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button shape', () => (
	<>
		<Button spacing="mr-s">default</Button> 
		<Button spacing="mr-s" shape="pill">pill</Button> 
		<Button spacing="mr-s" shape="round">round</Button> 
		<Button spacing="mr-s" shape="square">square</Button> 
		<Button spacing="mr-s" shape="last">last</Button> 
		<Button spacing="mr-s" shape="first">first</Button> 
	</>
));
