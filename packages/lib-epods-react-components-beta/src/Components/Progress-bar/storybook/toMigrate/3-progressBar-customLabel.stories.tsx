import React from 'react';
import { storiesOf } from '@storybook/react';

import { ProgressBar } from '../../';


export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module).add('Progress Bar With Custom Label', () => (
	<>
		<ProgressBar
			value={40}
			showLabel
			getProgressLabel={(currentValue: any, successValue: any) =>
				`${currentValue}mb out of ${successValue}mb downloaded`
			}
		/>
	</>
));
