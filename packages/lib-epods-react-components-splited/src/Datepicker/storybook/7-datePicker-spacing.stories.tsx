import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker } from '../';
import { engine } from './0-datePicker-info.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Spacing|Form/DatePicker', module).add('Date Picker spacing', () => (
	<StyletronProvider value={engine}>
		<Datepicker clearable spacing="space-stack-l"></Datepicker>
		<p>Next element</p>
	</StyletronProvider>
));
