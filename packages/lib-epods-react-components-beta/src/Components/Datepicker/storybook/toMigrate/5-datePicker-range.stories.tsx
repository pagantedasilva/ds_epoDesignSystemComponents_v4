import React from 'react';
import { storiesOf } from '@storybook/react';

import { Datepicker } from '../../';
import { FormControl } from '../../../Form-control';


export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module).add('Date Picker Range', () => (
	<>
	<FormControl label={'label'} caption={() => 'caption'}>
		<Datepicker range monthsShown={2}></Datepicker>
		</FormControl>
	</>
));
