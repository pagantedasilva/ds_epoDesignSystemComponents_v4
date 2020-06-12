import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../../../src/';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'DatePicker',
};

storiesOf('DatePicker', module).add('Date Picker Min Date', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<p>Min Date: 05.18.2021</p>
			<EpoDatepicker minDate={new Date(2021, 4, 18)}></EpoDatepicker>
		</div>
	</StyletronProvider>
));
