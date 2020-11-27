import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown } from '../';
import { Icon } from '../../Icon';
import { DocDropdown } from '../doc';
import { engine } from './00.Dropdown.stories';
import { action } from '@storybook/addon-actions';
import { FormControl } from '../../Form-control';
import { boolean } from '@storybook/addon-knobs';

export default {
	title: 'Playground/Form/Dropdown/Examples',
	component: DocDropdown,
};

const value: any[] = [];

const beforeOptions = {
	default: (
		<span style={{ paddingRight: '8px' }}>
			<Icon icon="check" color="transparent" />
		</span>
	),
	selected: (
		<span style={{ paddingRight: '8px' }}>
			<Icon icon="check" color="var(--epods--color-primary)" />
		</span>
	),
};

storiesOf('Form/Dropdown', module).add('Multi II', () => (
	<StyletronProvider value={engine}>
		<FormControl
			label={() => 'label'}
			caption={() => 'caption'}
			positive={boolean('positive', false, 'FormControl')}
			error={boolean('error', false, 'FormControl')}
			disabled={boolean('disabled', false, 'FormControl')}
		>
			<Dropdown
				options={[
					{ label: 'BAliceBlue', id: '#F0F8FF' },
					{ label: 'AntiqueWhite', id: '#FAEBD7' },
					{ label: 'Aqua', id: '#00FFFF' },
					{ label: 'Aquamarine', id: '#7FFFD4' },
					{ label: 'Azure', id: '#F0FFFF' },
					{ label: 'Beige', id: '#F5F5DC' },
				]}
				value={value}
				onChange={action('dropdown-onChange')}
				onInputChange={action('dropdown-onInputChange')}
				onOpen={action('dropdown-onOpen')}
				onClose={action('dropdown-onClose')}
				labelKey="label"
				valueKey="id"
				searchable={true}
				clearable={false}
				multi={true}
				filterOutSelected={false}
				closeOnSelect={false}
				placeholder=""
				itemBefore={beforeOptions}
				//onChange={({value}) => setValue(value)}
			/>
		</FormControl>
	</StyletronProvider>
));
