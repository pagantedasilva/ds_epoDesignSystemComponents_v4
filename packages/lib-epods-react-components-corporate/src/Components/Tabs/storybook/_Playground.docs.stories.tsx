import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Paragraph } from '@epo/epods-react-components/src/Components/Typography';
import React from 'react';
import { Tab } from 'src/Components/Tab';
import { Tabs } from '..';
import { TabsProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Navigation/Tabs',
	component: Tabs,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

export const PlaygroundLite = (args: TabsProps) => {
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
				<Tab
					title={
						<>
							Second
							<MIcon icon="open_in_new" size="small" />
						</>
					}
				>
					<Paragraph size={args.size}>Content 2</Paragraph>
				</Tab>
				<Tab
					title={
						<>
							<MIcon icon="open_in_new" size="small" />
							Third
						</>
					}
				>
					<Paragraph size={args.size}>Content 3</Paragraph>
				</Tab>
			</Tabs>
		</div>
	);
};
