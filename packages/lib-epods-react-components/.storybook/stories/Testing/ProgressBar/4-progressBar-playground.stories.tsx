import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../../../src';

import { engine } from '../../0-Welcome.stories';
import { boolean, number, select } from '@storybook/addon-knobs';

export default {
	title: 'ProgressBar',
};

storiesOf('ProgressBar', module)
	.addParameters({
		info: { disable: false, propTables: [EpoProgressBar], inline: true },
	})
	.add('Progress Bar Playground', () => (
		<StyletronProvider value={engine}>
			<EpoProgressBar
				value={number('value', 40)}
				barType={select(
					'barType',
					{
						Default: '',
						Custom: 'custom',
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
