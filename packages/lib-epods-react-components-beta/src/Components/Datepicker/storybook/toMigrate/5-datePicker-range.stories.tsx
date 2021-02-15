import React from 'react';
import { storiesOf } from '@storybook/react';

import { Datepicker } from '../../';
import { FormControl } from '../../../Form-control';


export default {
	title: 'toMigrate/DatePicker',
};

const DatepickerDemo = (props: any) => {
	const [value, setValue] = React.useState([new Date()]);

	const myOnChange = ({ date }: any) => {
		setValue(Array.isArray(date) ? date : [date]);
	};

	return <Datepicker  range monthsShown={2}  id={props.id} onChange={myOnChange} value={value}></Datepicker>;
};

storiesOf('ToMigrate/Form/DatePicker', module).add('Date Picker Range', () => (
	<>
	<FormControl label={'label'} caption={() => 'caption'}>
		<DatepickerDemo id="datepicker-demo"></DatepickerDemo>
		</FormControl>
	</>
));
