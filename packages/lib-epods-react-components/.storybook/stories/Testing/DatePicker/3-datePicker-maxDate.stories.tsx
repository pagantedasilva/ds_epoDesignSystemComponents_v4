import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../../../src/';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'DatePicker',
};

storiesOf('DatePicker', module).add('Date Picker Max Date', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<p>Max Date: 05.18.2021</p>
			<EpoDatepicker maxDate={new Date(2021, 5, 18)}></EpoDatepicker>
		</div>
	</StyletronProvider>
));
