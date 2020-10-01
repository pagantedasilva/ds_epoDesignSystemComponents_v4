import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-card-info.stories';

export default {
	title: 'Card',
};

storiesOf('Spacing|Information/Card', module).add('Card Spacing', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '350px' }}>
			<EpoCard
				spacing="space-stack-l"
				image="https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg"
				// onAction?: (e?: any) => void;
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
				</p>
			</EpoCard>
			<p>Next element</p>
			<EpoCard
				image="https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg"
				// onAction?: (e?: any) => void;
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
				</p>
			</EpoCard>
			<p>Next element</p>
		</div>
	</StyletronProvider>
));
