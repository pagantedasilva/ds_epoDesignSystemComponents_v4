import React from 'react';
import { storiesOf } from '@storybook/react';

import { ProgressBar } from '../../';


export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module).add('Progress Bar Label', () => (
	<>
		<ProgressBar value={40} showLabel />
	</>
));
