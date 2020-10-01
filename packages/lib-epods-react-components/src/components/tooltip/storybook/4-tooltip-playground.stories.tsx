import React from 'react';
import { storiesOf } from '@storybook/react';
import { Button as EpoButton } from '../../..';
import { Tooltip as EpoTooltip } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from './1-tooltip-base.stories';
import { text, select } from '@storybook/addon-knobs';

export default {
	title: 'Tooltip',
};

storiesOf('Playground|Overlays/Tooltip', module)
	.addParameters({
		info: { disable: false, propTables: [EpoButton], inline: true },
	})
	.add('Tooltip Playground', () => (
		<StyletronProvider value={engine}>
			<p>
				<EpoTooltip
					content={text('content', 'Tooltips display short messages')}
					position={select(
						'position',
						{
							right: 'right',
							bottom: 'bottom',
						},
						'right',
					)}
					iconBefore={text('iconBefore', 'search')}
					iconAfter={text('iconAfter', '')}
				>
					Tooltip stateful example in texts
				</EpoTooltip>
			</p>
		</StyletronProvider>
	));
