import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';

import { engine } from './1-datePicker-base.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker clearable', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoDatepicker clearable></EpoDatepicker>
		</div>
	</StyletronProvider>
));
