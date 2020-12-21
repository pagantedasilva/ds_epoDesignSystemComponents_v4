import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Input } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
const engine = new Styletron({ prefix: 'epo-bt-props-' });

export default {
	title: 'Input',
	component: Input,
};

storiesOf('Form/Input', module).add('Input props', () => (
	<StyletronProvider value={engine}>
		<Input 
			id="input-id" 
			role="input-role" 
			data-any="data-attribute" 
			ariaLabel="input-label" 
			name="input-name"
			aria-whatever="aria-attribute"
			tabIndex="16">
				Primary
		</Input>
	</StyletronProvider>
));
