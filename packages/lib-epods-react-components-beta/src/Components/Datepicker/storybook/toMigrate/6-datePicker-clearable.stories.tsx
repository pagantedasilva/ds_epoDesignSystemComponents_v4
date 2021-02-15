import React from 'react';
import { storiesOf } from '@storybook/react';

import { Datepicker } from '../../';
import { FormControl } from '../../../Form-control';


export default {
	title: 'toMigrate/DatePicker',
};

storiesOf('ToMigrate/Form/DatePicker', module).add('Date Picker clearable', () => (
	<>
	<FormControl label={'label'} caption={() => 'caption'}>
		<Datepicker clearable></Datepicker>
		</FormControl>
	</>
));
