import React from 'react';
import { storiesOf } from '@storybook/react';
import { BaseProvider, LightTheme } from 'baseui';
import { StatefulTooltip } from '../../';
export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module)
	.add('Tooltip trigger', () => (
			<BaseProvider theme={LightTheme}>
<StatefulTooltip content="Tooltips display short messages." position="right" triggerType="click">
	Tooltip stateful example in texts
</StatefulTooltip>
			</BaseProvider>
	));
