import React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { StatefulTooltip } from '../../';

export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module).add('Tooltip In Buttons Base', () => (
	<StyletronProvider value={engine}>
		<StatefulTooltip content="Tooltips display short messages." position="right">
			<span><Button theme="primary">Hover here</Button></span>
		</StatefulTooltip>
	</StyletronProvider>
));
