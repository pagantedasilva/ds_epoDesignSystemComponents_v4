import * as React from 'react';
import { storiesOf } from '@storybook/react';

import { Input } from '../../';
import { FormControl } from '../../../Form-control';


export default {
	title: 'Input',
	component: Input,
};

storiesOf('Form/Input', module).add('Input props', () => (
	<>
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
	</>
));
