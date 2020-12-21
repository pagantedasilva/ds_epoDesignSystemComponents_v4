import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker } from '../..';
import { DocDatepicker } from '../../doc';
import { FormControl } from '../../../Form-control';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'DatePicker',
};

storiesOf('Form/DatePicker', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocDatepicker],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Datepicker clearable></Datepicker>
			);
		};`,
		},
	})
	.add('DatePicker', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px', margin: '25px', marginTop: '25px', zIndex: 99999, position: 'relative' }}>
		<FormControl label={'label'} caption={() => 'caption'}>
				<Datepicker clearable></Datepicker>
				</FormControl>
			</div>
		</StyletronProvider>
	));
