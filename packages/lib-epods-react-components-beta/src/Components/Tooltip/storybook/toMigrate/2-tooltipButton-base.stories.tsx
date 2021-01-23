import React from 'react';
import { storiesOf } from '@storybook/react';
import { Button } from '../../../Button';
import { StatefulTooltip } from '../../';

export default {
	title: 'Tooltip',
};

storiesOf('Overlays/Tooltip', module).add('Tooltip In Buttons Base', () => (
		<StatefulTooltip content="Tooltips display short messages." position="right">
			<span><Button theme="primary">Hover here</Button></span>
		</StatefulTooltip>
));
