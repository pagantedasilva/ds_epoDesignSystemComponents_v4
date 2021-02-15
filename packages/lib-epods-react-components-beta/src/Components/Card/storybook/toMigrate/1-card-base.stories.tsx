import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../';

export default {
	title: 'toMigrate/Card',
};

storiesOf('ToMigrate/Information/Card', module).add('Card Base', () => (
		<div style={{ width: '350px' }}>
			<EpoCard>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
				</p>
			</EpoCard>
		</div>
));
