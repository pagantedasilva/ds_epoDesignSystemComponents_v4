import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocDatepicker } from '../doc';
import {engine} from './0-datePicker-info.stories'

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module)
	.add('Date Picker Base', () => (
		<StyletronProvider value={engine}>
			<EpoDatepicker></EpoDatepicker>
		</StyletronProvider>
	));
