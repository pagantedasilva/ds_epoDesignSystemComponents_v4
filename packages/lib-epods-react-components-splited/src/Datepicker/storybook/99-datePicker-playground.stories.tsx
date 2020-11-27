import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Datepicker } from '../';
import { Icon } from '../../Icon';
import { boolean, number, object } from '@storybook/addon-knobs';
import { engine } from './0-datePicker-info.stories';

export default {
	title: 'DatePicker',
};

storiesOf('Playground|Form/DatePicker', module).add('Date Picker Playground', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<Datepicker
				allowed={boolean('allowed', true)}
				displayMode={number('mode', 0)}
				denied={<Icon icon="warning" />}
				clearable={boolean('clearable', true)}
				range={boolean('range', true)}
				disabled={boolean('disabled', false)}
				value={object('value', [new Date('1996-05-18'), new Date('1996-06-18')])}
			></Datepicker>
		</div>
	</StyletronProvider>
));
