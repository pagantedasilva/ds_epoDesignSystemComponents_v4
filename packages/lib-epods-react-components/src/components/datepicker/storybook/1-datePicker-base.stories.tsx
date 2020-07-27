import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-datepicker-' });

export default {
	title: 'DatePicker',
};

storiesOf('DatePicker', module).add('Date Picker Base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoDatepicker></EpoDatepicker>
		</div>
	</StyletronProvider>
));
