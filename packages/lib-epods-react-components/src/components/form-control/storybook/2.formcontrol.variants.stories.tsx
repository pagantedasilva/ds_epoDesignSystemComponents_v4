import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import {FormControl} from '..';
import { Input } from 'components/input';
import { engine } from './1.formcontrol.info.stories';

export default {
	title: 'Form control',
};

storiesOf('Experimental/Form control', module).add('Form-control variants', () => (
	<StyletronProvider value={engine}>
		<FormControl
			label={() => "label"}
			error={() => "error caption"}
		>
			<Input />
		</FormControl>
		<br />
		<br />
		
		<FormControl
			label={() => "label"}
			positive={() => "positive scaption"}
		>
			<Input />
		</FormControl>
	</StyletronProvider>
));
