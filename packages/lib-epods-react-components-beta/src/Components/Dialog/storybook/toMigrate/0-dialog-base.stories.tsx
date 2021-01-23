import React from 'react';
import { storiesOf } from '@storybook/react';

import { DemoDialog } from './story-components';


export default {
	title: 'Dialog',
};

storiesOf('Overlays/Dialog', module)
	.add('Dialog', () => (
		<>
			<DemoDialog />
		</>
	));
