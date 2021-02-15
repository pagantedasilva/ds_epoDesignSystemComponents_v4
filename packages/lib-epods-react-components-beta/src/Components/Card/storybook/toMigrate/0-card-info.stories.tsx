import React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../';

export default {
	title: 'toMigrate/Card',
};

storiesOf('ToMigrate/Information/Card', module)
	.add('Card', () => (
			<div style={{ width: '450px' }}>
				<EpoCard
					title={'Card title'}
					action={'Action button'}
					onAction={(e: Event) => console.log(e)}
					icon={'menu'}
					data-attr="attr"
				>
					<p>
						Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis
						nisl
					</p>
				</EpoCard>
			</div>
	));
