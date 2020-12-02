import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker } from '../';
import { engine } from './0-datePicker-info.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker status', () => (
	<StyletronProvider value={engine}>
		<Datepicker positive></Datepicker>
		<br />
		<Datepicker error></Datepicker>
		<br />
		<Datepicker disabled></Datepicker>
	</StyletronProvider>
));
