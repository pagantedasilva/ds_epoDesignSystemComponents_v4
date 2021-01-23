import React from 'react';
import { storiesOf } from '@storybook/react';
import { BaseProvider, LightTheme } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { StatefulTooltip } from '../../';
export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module)
	.add('Tooltip trigger', () => (
		<StyletronProvider value={engine}>
			<BaseProvider theme={LightTheme}>
<StatefulTooltip content="Tooltips display short messages." position="right" triggerType="click">
	Tooltip stateful example in texts
</StatefulTooltip>
			</BaseProvider>
		</StyletronProvider>
	));
