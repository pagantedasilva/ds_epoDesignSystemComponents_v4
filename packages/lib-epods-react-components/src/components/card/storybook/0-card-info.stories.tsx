import React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard, Icon } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { text, boolean, number } from '@storybook/addon-knobs';
import { DocCard } from '../doc';
export const engine = new Styletron({ prefix: 'epo-card-' });

export default {
	title: 'Card',
};

storiesOf('Information/Card', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocCard],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<EpoCard
					title={'Card title'}
					action={'Action button'}
					onAction={(e: Event) => console.log(e)}
					icon={'menu'}
				>
					<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
					</p>
				</EpoCard>
			);
		};`,
		},
	})
	.add('Card Info', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '450px' }}>
				<EpoCard
					title={'Card title'}
					action={'Action button'}
					onAction={(e: Event) => console.log(e)}
					icon={'menu'}
					id="asdf"
					data-asdf="asdf"
				>
					<p>
						Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis
						nisl
					</p>
				</EpoCard>
			</div>
		</StyletronProvider>
	));
