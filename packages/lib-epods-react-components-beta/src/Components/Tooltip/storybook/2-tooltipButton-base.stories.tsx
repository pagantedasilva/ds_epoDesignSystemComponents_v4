import React from 'react';
import { storiesOf } from '@storybook/react';

import { ITooltip } from '../';
import { Button } from '../../Button';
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
storiesOf('Overlays/Tooltip', module).add('Tooltip In Buttons Base', () => (
	<StyletronProvider value={engine}>
		<Button theme="large" tooltip={tooltip}>
			Hover here
		</Button>
	</StyletronProvider>
));
