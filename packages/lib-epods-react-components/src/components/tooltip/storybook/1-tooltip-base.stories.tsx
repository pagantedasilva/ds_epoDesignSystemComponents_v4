import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tooltip, TooltipBase } from '../';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tooltip-' });
import { BaseProvider, LightTheme } from 'baseui';
import { StatefulTooltip } from 'baseui/tooltip';

export default {
	title: 'Tooltip',
};

<<<<<<< HEAD
storiesOf('Overlays/Tooltip', module)
.addParameters({
	info: {
		disable: false,
		propTables: [StatefulTooltip],
		inline: true,
		source: false,
		text: `
=======
storiesOf('Tooltip', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [StatefulTooltip],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
	export const Demo = () => {
		return (			
			<Tooltip content="Tooltips display short messages." position="right">
				Tooltip stateful example in texts
			</Tooltip>
		);
	};`,
		},
	})
	.add('Tooltip In Text Base', () => (
		<StyletronProvider value={engine}>
			<BaseProvider theme={LightTheme}>
				<Tooltip content="Tooltips display short messages." position="right">
					Tooltip stateful example in texts
				</Tooltip>
			</BaseProvider>
		</StyletronProvider>
	));
