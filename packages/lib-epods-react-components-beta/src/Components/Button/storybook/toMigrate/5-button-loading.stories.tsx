import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button loading', () => (
	<StyletronProvider value={engine}>
		<Button isLoading={true}>Button</Button>
		<Button isLoading={true} aria-label="Loading" />
	</StyletronProvider>
));
