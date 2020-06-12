import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon as EpoIcon } from './../../../../src/components/icon/index';
import { select } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Icon',
};

// const renderIcons = icons.map((item, key) => <EpoIcon key={Date.now() + '-' + key} icon={item}></EpoIcon>);

storiesOf('Icon', module).add('Icon playground', () => (
	<StyletronProvider value={engine}>
		<EpoIcon
			icon={select(
				'icon',
				{
					Check: 'check',
					'Bug Report': 'bug_report',
					Work: 'work',
					'Insert Emoticon': 'insert_emoticon',
					'Monetization On': 'monetization_on',
					Star: 'star',
					'AC Unit': 'ac_unit',
					'Add Photo Alternate': 'add_photo_alternate',
					Collapsed: 'collapsed',
					Expand: 'expand',
					Settings: 'settings',
					Filter: 'filter',
				},
				'check',
			)}
		></EpoIcon>
	</StyletronProvider>
));
