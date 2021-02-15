import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../';

export default {
	title: 'toMigrate/Card',
};

storiesOf('ToMigrate/Information/Card', module).add('Card With Icon', () => (
		<div style={{ width: '350px' }}>
			<EpoCard
				title="Card title"
				icon="menu"
				// onAction?: (e?: any) => void;
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
				</p>
			</EpoCard>
		</div>
));
