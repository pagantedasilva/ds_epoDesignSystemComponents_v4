import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../index';
import { select } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocIcon } from '../doc';
export const engine = new Styletron({ prefix: 'epo-icon-' });

export default {
	title: 'Icon',
};

storiesOf('Basics/sIcon', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocIcon],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Icon icon="check" />
			);
		};`,
		},
	})
	.add('Icon playground', () => (
		<StyletronProvider value={engine}>
			<Icon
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
			></Icon>
		</StyletronProvider>
	));
