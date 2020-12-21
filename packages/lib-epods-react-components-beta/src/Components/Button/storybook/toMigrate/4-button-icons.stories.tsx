import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button icons', () => (
	<StyletronProvider value={engine}>
		<Button iconBefore="warning">Before</Button> 
		<Button iconAfter="check">After</Button>
		<Button iconBefore="edit" ariaLabel="action_name" />
	</StyletronProvider>
));
