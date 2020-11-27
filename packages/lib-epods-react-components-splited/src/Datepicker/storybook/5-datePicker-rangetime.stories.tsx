import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker } from '../';
import { engine } from './0-datePicker-info.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker Range time', () => (
	<StyletronProvider value={engine}>
		<Datepicker range timeSelectStart timeSelectEnd></Datepicker>
	</StyletronProvider>
));
