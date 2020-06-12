import React from 'react';
import { storiesOf } from '@storybook/react';

import { Button as EpoButton, ITooltip } from '../../../../src';
import { Provider as StyletronProvider } from 'styletron-react';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Tooltip',
};

//let expanded = false;
const tooltip: ITooltip = {
	content: 'Tooltips display short messages',
	position: 'right',
};
storiesOf('Tooltip', module).add('Tooltip In Buttons Base', () => (
	<StyletronProvider value={engine}>
		<EpoButton theme="large" tooltip={tooltip}>
			Hover here
		</EpoButton>
	</StyletronProvider>
));
