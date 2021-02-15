import React from 'react';
import { storiesOf } from '@storybook/react';

import { DemoDialog } from './story-components';


export default {
	title: 'toMigrate/Dialog',
};

storiesOf('ToMigrate/Overlays/Dialog', module)
	.add('Dialog', () => (
		<>
			<DemoDialog />
		</>
	));
