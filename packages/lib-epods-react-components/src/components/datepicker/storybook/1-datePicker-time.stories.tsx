import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';
import { engine } from './0-datePicker-info.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker time', () => (
	<StyletronProvider value={engine}>
		<EpoDatepicker timeSelectStart peekNextMonth></EpoDatepicker>
	</StyletronProvider>
));
