import React from 'react';
import { storiesOf } from '@storybook/react';
import { StatefulTooltip } from '../../../Tooltip';
import { BaseProvider, LightTheme } from 'baseui';

export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module).add('Tooltip Icons', () => (
		<BaseProvider theme={LightTheme}>
			<StatefulTooltip content="Tooltips display short messages." position="right" iconAfter="info">
				Icon After
			</StatefulTooltip>
		</BaseProvider>
));
