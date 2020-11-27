import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Dropdown as EpoDropdown } from '../../';
import { Icon } from '../../../Icon';
import { DocDropdown } from '../../doc';
import { engine } from '../00.Dropdown.stories';

export default {
	title: 'Select',
	component: DocDropdown,
};

const beforeOptions = {
	default: (
		<span style={{ paddingRight: '8px', display: 'flex' }}>
			<Icon icon="check" color="transparent" />
		</span>
	),
	selected: (
		<span style={{ paddingRight: '8px', display: 'flex' }}>
			<Icon icon="check" color="var(--epods--color-primary)" />
		</span>
	),
};

storiesOf('Form/Dropdown/Drupal', module).add('custom based on status', () => (
	<StyletronProvider value={engine}>
		<EpoDropdown
			preset={'select'}
			options={[
				{ label: 'AntiqueWhite', id: '#FAEBD7' },
				{ label: 'Aqua', id: '#00FFFF' },
				{ label: 'Aquamarine', id: '#7FFFD4' },
				{ label: 'Azure', id: '#F0FFFF' },
				{ label: 'Beige', id: '#F5F5DC' },
			]}
			itemBefore={beforeOptions}
		/>
	</StyletronProvider>
));
