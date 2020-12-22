import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';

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
			aria-label="button-label" 
			name="button-name"
			type="submit"
			aria-whatever="aria-attribute"
			tabIndex="16">
				Primary
		</Button>
		<br />
		<pre>
		&lt;Button 
		<br />&nbsp;&nbsp;&nbsp;id="button-id" 
		<br />&nbsp;&nbsp;&nbsp;role="button-role" 
		<br />&nbsp;&nbsp;&nbsp;data-any="data-attribute" 
		<br />&nbsp;&nbsp;&nbsp;aria-label="button-label" 
		<br />&nbsp;&nbsp;&nbsp;name="button-name"
		<br />&nbsp;&nbsp;&nbsp;type="submit"
		<br />&nbsp;&nbsp;&nbsp;aria-whatever="aria-attribute"
		<br />&nbsp;&nbsp;&nbsp;tabIndex="16"&gt;
		<br />Primary
		<br />&lt;/Button&gt;
		</pre>
	</StyletronProvider>
));
