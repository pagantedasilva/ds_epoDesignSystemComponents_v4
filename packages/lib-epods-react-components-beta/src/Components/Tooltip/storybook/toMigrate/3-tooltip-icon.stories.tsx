import React from 'react';
import { storiesOf } from '@storybook/react';
import { StatefulTooltip } from '../../../Tooltip';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider, LightTheme } from 'baseui';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module).add('Tooltip Icons', () => (
	<StyletronProvider value={engine}>
		<BaseProvider theme={LightTheme}>
			<StatefulTooltip content="Tooltips display short messages." position="right" iconAfter="info">
				Icon After
			</StatefulTooltip>
		</BaseProvider>
	</StyletronProvider>
));
