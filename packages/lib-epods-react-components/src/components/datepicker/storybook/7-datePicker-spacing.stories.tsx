import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';

import { engine } from './1-datePicker-base.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker/Examples', module).add('Date Picker spacing', () => (
	<StyletronProvider value={engine}>
		<EpoDatepicker clearable spacing="space-inset-l"></EpoDatepicker>
	</StyletronProvider>
));
