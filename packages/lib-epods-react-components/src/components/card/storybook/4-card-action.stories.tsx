import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-card-info.stories';

export default {
	title: 'Card',
};

storiesOf('Information/Card/Examples', module).add('Card With Action', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '350px' }}>
			<EpoCard
				action="Action button"
				// onAction?: (e?: any) => void;
			>
				<p>
					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl
				</p>
			</EpoCard>
		</div>
	</StyletronProvider>
));
