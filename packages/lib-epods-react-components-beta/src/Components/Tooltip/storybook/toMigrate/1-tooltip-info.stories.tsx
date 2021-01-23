import React from 'react';
import { storiesOf } from '@storybook/react';
import { BaseProvider, LightTheme } from 'baseui';
import { StatefulTooltip } from '../../';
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
			<StatefulTooltip content="Tooltips display short messages." position="right">
				Tooltip stateful example in texts
			</StatefulTooltip>
		);
	};`,
		},
	})
	.add('Tooltip info', () => (
			<BaseProvider theme={LightTheme}>
				<StatefulTooltip content="Tooltips display short messages." position="right">
					Tooltip stateful example in texts
				</StatefulTooltip>
			</BaseProvider>
	));
