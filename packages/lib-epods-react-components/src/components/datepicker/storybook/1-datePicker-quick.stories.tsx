import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';
import { engine } from './0-datePicker-info.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker quick', () => (
	<StyletronProvider value={engine}>
		<EpoDatepicker quickSelect peekNextMonth></EpoDatepicker>
	</StyletronProvider>
));
