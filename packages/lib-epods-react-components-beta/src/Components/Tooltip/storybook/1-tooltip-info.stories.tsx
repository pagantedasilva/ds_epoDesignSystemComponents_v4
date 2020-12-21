import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tooltip, TooltipBase } from '../';
import { BaseProvider, LightTheme } from 'baseui';
import { StatefulTooltip } from 'baseui/tooltip';
import { engine } from './1-tooltip-base.stories';
export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [StatefulTooltip],
			inline: true,
			source: false,
			text: `
	export const Demo = () => {
		return (			
			<Tooltip content="Tooltips display short messages." position="right">
				Tooltip stateful example in texts
			</Tooltip>
		);
	};`,
		},
	})
	.add('Tooltip', () => (
		<StyletronProvider value={engine}>
			<BaseProvider theme={LightTheme}>
				<Tooltip content="Tooltips display short messages." position="right">
					Tooltip stateful example in texts
				</Tooltip>
			</BaseProvider>
		</StyletronProvider>
	));
