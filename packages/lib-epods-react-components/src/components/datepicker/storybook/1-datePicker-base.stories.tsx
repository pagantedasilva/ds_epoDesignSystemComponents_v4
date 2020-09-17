import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker as EpoDatepicker } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocDatepicker } from '../doc';
export const engine = new Styletron({ prefix: 'epo-datepicker-' });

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
				<Datepicker></Datepicker>
			);
		};`,
		},
	})
	.add('Date Picker Base', () => (
		<StyletronProvider value={engine}>
			<EpoDatepicker></EpoDatepicker>
		</StyletronProvider>
	));
