import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Card as EpoCard, Icon } from '../../..';
import { engine } from './0-card-info.stories';
import { text, boolean, number } from '@storybook/addon-knobs';

export default {
	title: 'Card',
};

storiesOf('Playground|Information/Card', module)
	.addParameters({
		info: { disable: false, propTables: [EpoCard], inline: true },
	})
	.add('Card Playground', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '450px' }}>
				<EpoCard
					title={text('title', 'Card title')}
					action={text('action', 'Action button')}
					allowed={boolean('allowed', true)}
					displayMode={number('mode', 0)}
					denied={<Icon icon="warning" />}
					image={text(
						'img',
						'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg',
					)}
					icon={text('icon', 'menu')}
					// onAction?: (e?: any) => void;
				>
					<p>
						{text(
							'content',
							'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl',
						)}
					</p>
				</EpoCard>
			</div>
		</StyletronProvider>
	));
