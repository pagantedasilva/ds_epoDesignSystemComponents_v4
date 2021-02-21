import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../';

export default {
	title: 'toMigrate/Card',
};

storiesOf('ToMigrate/Information/Card', module).add('Card Spacing', () => (
		<div style={{ width: '350px' }}>
			<EpoCard
				className="space-stack-l"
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
));
