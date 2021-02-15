import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Datepicker } from '../..';
import { FormControl } from '../../../Form-control';
import { ProgressSteps } from '../../../../Themes/epo/themeProvider/components';

export default {
	title: 'toMigrate/DatePicker',
};

const DatepickerDemo = (props: any) => {
	const [count, setCount] = useState(0);
	const [value, setValue] = React.useState([new Date()]);

	const myOnChange = ({ date }) => {
		setValue(Array.isArray(date) ? date : [date]);
		setCount(count + 1);
		console.log(count);
	};

	return <Datepicker range id={props.id} onChange={myOnChange} value={value}></Datepicker>;
};

storiesOf('ToMigrate/Form/DatePicker', module).add('Date Picker Base', () => (
	<FormControl label={'label'} caption={() => 'caption'}>
		<DatepickerDemo id="datepicker-demo" />
	</FormControl>
));
