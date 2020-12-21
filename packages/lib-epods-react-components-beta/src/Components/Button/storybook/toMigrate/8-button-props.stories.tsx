import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-props-' });

export default {
	title: 'Button',
	component: Button,
};

storiesOf('Basics/Button', module).add('Button props', () => (
	<StyletronProvider value={engine}>
		<Button 
			id="button-id" 
			role="button-role" 
			data-any="data-attribute" 
			ariaLabel="button-label" 
			name="button-name"
			type="submit"
			aria-whatever="aria-attribute"
			tabIndex="16">
				Primary
		</Button>
	</StyletronProvider>
));
