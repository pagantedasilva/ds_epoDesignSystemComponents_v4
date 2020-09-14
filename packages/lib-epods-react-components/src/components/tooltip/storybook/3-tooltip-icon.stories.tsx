import React from 'react';
import { storiesOf } from '@storybook/react';
import { Tooltip as EpoTooltip } from '../../..';
import { Button as EpoButton } from '../../..';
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
storiesOf('Overlays/Tooltip/Examples', module).add('Tooltip Icons', () => (
	<StyletronProvider value={engine}>
		<EpoButton theme="large" tooltip={tooltip}>
			Icon Before
		</EpoButton>
		<br />
		<p>
			<EpoTooltip content="Tooltips display short messages." position="right" iconAfter="info">
				Icon After
			</EpoTooltip>
		</p>
	</StyletronProvider>
));
