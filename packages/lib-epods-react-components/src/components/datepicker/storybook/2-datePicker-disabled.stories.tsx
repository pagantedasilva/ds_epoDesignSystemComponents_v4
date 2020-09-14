import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';

import { engine } from './1-datePicker-base.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker/Examples', module).add('Date Picker status', () => (
	<StyletronProvider value={engine}>
		<EpoDatepicker positive></EpoDatepicker>
		<br />
		<EpoDatepicker error></EpoDatepicker>
		<br />
		<EpoDatepicker disabled></EpoDatepicker>
	</StyletronProvider>
));
