import React from 'react';
import { Tabs, IPropTypes } from './TabsMotionDoc';
import { Tab } from '../../Tab';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';


import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'
import { Paragraph } from '../../Typography';
export default {
	title: 'Navigation/Tabs',
	component: Tabs,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = (args: IPropTypes) => {
	return (
		<div className="p-m">
			<Tabs
				disabled={args.disabled}
				reverse={args.reverse}
				headerColor={args.headerColor}
				fill={args.fill}
				size={args.size}
				orientation={args.orientation}
				arrows={args.arrows}
				fitTabs={args.fitTabs}
				initTab={args.initTab}
				activateOnFocus={args.activateOnFocus}
				noUnderline={args.noUnderline}
			>
				<Tab title="First">
					<Paragraph size={args.size}>Content 1</Paragraph>
				</Tab>
				<Tab title={(<>Second<OpenInNew className="m-0 ml-xs" /></>)}>
					<Paragraph size={args.size}>Content 2</Paragraph>
				</Tab>
				<Tab title={(<><OpenInNew className="m-0 mr-xs" />Third</>)}>
					<Paragraph size={args.size}>Content 3</Paragraph>
				</Tab>
			</Tabs>
		</div >
	);
};
