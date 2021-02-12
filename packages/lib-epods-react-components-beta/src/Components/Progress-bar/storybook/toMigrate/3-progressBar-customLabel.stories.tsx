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
			getProgressLabel={(currentValue: any, successValue: any) => {
				return (
					<div style={{ display: "flex", margin: "0 12px", justifyContent: "space-between" }}>
						<div> {currentValue}mb out of {successValue}mb downloaded </div>
						<div> {currentValue * 100 / successValue}% </div>
					</div>
				)
			}
			}
		/>
	</>
));
