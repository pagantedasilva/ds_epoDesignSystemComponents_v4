import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Toggle, IPropTypes } from './ToggleDoc';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'

export default {
	title: 'Forms/Toggle',
	component: Toggle,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = (args: any) => {
	const [isCheckedLargeLabel, setCheckedLargeLabel] = React.useState(false);
	const [isChecked, setChecked] = React.useState(false);

	return (
		<div className="p-m" style={{ width: '300px' }}>
			<Toggle {...args}
				className={args.justifyContentBetween
					? "justify-content-between w100 d-flex"
					: "d-flex"}
				checked={isCheckedLargeLabel}
				innerLabels={args.innerLabels && ['On', 'Off']}
				onChange={(e: any) => setCheckedLargeLabel(e.target.checked)}>
				Toggle with large label
			</Toggle>
			<Toggle {...args}
				className={args.justifyContentBetween
					? "justify-content-between w100 d-flex"
					: "d-flex"}
				checked={!isChecked}
				innerLabels={args.innerLabels && ['On', 'Off']}
				onChange={(e: any) => setChecked(!e.target.checked)}>
				Toggle label
			</Toggle>
		</div>
	)
};
