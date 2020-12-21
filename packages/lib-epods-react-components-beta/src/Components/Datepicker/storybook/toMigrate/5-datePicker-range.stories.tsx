import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker } from '../../';
import { FormControl } from '../../../Form-control';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker Range', () => (
	<StyletronProvider value={engine}>
	<FormControl label={'label'} caption={() => 'caption'}>
		<Datepicker range monthsShown={2}></Datepicker>
		</FormControl>
	</StyletronProvider>
));
