import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Card as EpoCard } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../0-Welcome.stories';
import { text } from '@storybook/addon-knobs';

export default {
	title: 'Card',
};

storiesOf('Card', module).add('Card With Action', () => (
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
