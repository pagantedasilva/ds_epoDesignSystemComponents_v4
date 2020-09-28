import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker, FormControl } from '../../..';

import { engine } from './1-datePicker-base.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker/Examples', module).add('FormControl', () => (
	<StyletronProvider value={engine}>
		<FormControl label={'label'} caption={() => 'caption'}>
			<EpoDatepicker clearable></EpoDatepicker>
		</FormControl>
	</StyletronProvider>
));
