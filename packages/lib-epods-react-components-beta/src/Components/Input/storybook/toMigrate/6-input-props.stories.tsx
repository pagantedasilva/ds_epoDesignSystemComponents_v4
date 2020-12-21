import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Input } from '../../';
import { FormControl } from '../../../Form-control';
import { engine } from '../../../../../.storybook/StyletronEngine';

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
