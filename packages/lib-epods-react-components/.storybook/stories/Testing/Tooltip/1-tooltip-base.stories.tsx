import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tooltip as EpoTooltip } from '../../../../src';
import { engine } from '../../0-Welcome.stories';
import { BaseProvider, LightTheme } from 'baseui';

export default {
	title: 'Tooltip',
};

storiesOf('Tooltip', module).add('Tooltip In Text Base', () => (
	<StyletronProvider value={engine}>
		<BaseProvider theme={LightTheme}>
			<EpoTooltip content="Tooltips display short messages." position="top">
				Tooltip stateful example in texts
			</EpoTooltip>
		</BaseProvider>
	</StyletronProvider>
));
