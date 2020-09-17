import React from 'react';
import { storiesOf } from '@storybook/react';

import { Button as EpoButton, ITooltip } from '../../..';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from './1-tooltip-base.stories';

export default {
	title: 'Tooltip',
};

//let expanded = false;
const tooltip: ITooltip = {
	content: 'Tooltips display short messages',
	position: 'right',
};
storiesOf('Overlays/Tooltip/Examples', module).add('Tooltip In Buttons Base', () => (
	<StyletronProvider value={engine}>
		<EpoButton theme="large" tooltip={tooltip}>
			Hover here
		</EpoButton>
	</StyletronProvider>
));
