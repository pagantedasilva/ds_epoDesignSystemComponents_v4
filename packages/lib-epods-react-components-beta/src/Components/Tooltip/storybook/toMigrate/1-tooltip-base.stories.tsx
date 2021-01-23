import React from 'react';
import { storiesOf } from '@storybook/react';
import { StatefulTooltip } from '../..';
import { BaseProvider, LightTheme } from 'baseui';

export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module).add('Tooltip', () => (
		<BaseProvider theme={LightTheme}>
			<StatefulTooltip content="Tooltips display short messages." position="right">
				Tooltip stateful example in texts
			</StatefulTooltip>
		</BaseProvider>
));
