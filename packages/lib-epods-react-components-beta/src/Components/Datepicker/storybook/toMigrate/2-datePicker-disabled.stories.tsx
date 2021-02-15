import React from 'react';
import { storiesOf } from '@storybook/react';
import { Datepicker } from '../../';
import { FormControl } from '../../../Form-control';

export default {
	title: 'toMigrate/DatePicker',
};

storiesOf('ToMigrate/Form/DatePicker', module).add('Date Picker status', () => (
	<>
	<FormControl label={'label'} caption={() => 'caption'}>
		<Datepicker positive></Datepicker>
		</FormControl>
		<br />
		<FormControl label={'label'} caption={() => 'caption'}>
		<Datepicker error></Datepicker>
		</FormControl>
		<br />
		<FormControl label={'label'} caption={() => 'caption'}>
		<Datepicker disabled></Datepicker>
		</FormControl>
	</>
));
