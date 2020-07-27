import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-card-' });

export default {
	title: 'Card',
};

storiesOf('Card', module).add('Card Base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '350px' }}>
			<EpoCard>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
				</p>
			</EpoCard>
		</div>
	</StyletronProvider>
));
