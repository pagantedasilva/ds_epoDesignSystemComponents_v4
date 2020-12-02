import React from 'react';
import { storiesOf } from '@storybook/react';
import { Tooltip } from '../../Tooltip';
import { Button } from '../../Button';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from './1-tooltip-base.stories';

export default {
	title: 'Tooltip',
};

//let expanded = false;
const tooltip = {
	content: 'Tooltips display short messages',
	position: 'right' as const,
	iconBefore: 'info',
};
storiesOf('Overlays/Tooltip', module).add('Tooltip Icons', () => (
	<StyletronProvider value={engine}>
		<Button theme="large" tooltip={tooltip}>
			Icon Before
		</Button>
		<br />
		<p>
			<Tooltip content="Tooltips display short messages." position="right" iconAfter="info">
				Icon After
			</Tooltip>
		</p>
	</StyletronProvider>
));
