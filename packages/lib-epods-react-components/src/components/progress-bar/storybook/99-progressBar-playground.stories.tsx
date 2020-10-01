import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../..';

import { engine } from './1-progressBar-base.stories';
import { boolean, number, select } from '@storybook/addon-knobs';
import { DocProgressBar } from '../doc';

export default {
	title: 'ProgressBar',
};

storiesOf('Playground|Information/ProgressBar', module)
	.addParameters({
		info: { disable: false, propTables: [DocProgressBar], inline: true },
	})
	.add('Progress Bar Playground', () => (
		<StyletronProvider value={engine}>
			<EpoProgressBar
				value={number('value', 40)}
				barType={select(
					'barType',
					{
						Default: '',
						Thick: 'thick',
					},
					'',
				)}
				max={number('max', 100)}
				showLabel={boolean('showLabel', true)}
				allowed={boolean('allowed', true)}
				displayMode={number('displayMode', 0)}
				getProgressLabel={(currentValue: any, successValue: any) =>
					`${currentValue}mb out of ${successValue}mb downloaded`
				}
			/>
		</StyletronProvider>
	));
