import React from 'react';
import { storiesOf } from '@storybook/react';
import { Card } from '../';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocCard } from '../doc';
export const engine = new Styletron({ prefix: 'epo-card-' });

export default {
	title: 'Card',
};

storiesOf('Doc|Information', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocCard],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Card
					title={'Card title'}
					action={'Action button'}
					onAction={(e: Event) => console.log(e)}
					icon={'menu'}
				>
					<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
					</p>
				</Card>
			);
		};`,
		},
	})
	.add('Card', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '450px' }}>
				<Card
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
				</Card>
			</div>
		</StyletronProvider>
	));
