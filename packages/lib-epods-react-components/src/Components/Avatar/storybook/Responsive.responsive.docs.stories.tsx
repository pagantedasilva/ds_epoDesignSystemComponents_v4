//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { ExaminerA } from '../../../Icons/ExaminerA';
import { C5s } from '../../Typography';
export default {
	title: 'Information/Avatar/Responsive/Truncate',
	component: Avatar,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{playgroundStyles}
					</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => {
	const [css] = useStyletron();
	return (
		<Button
			//tabIndex={0} role='button'
			theme="minimal"
			onClick={() => console.log("onclick event")}
			//onKeyPress={() => console.log("onclick event")}
			className={\`d-inline-flex align-items-center\`
			}>
			<Avatar name={'Florinel Maierean'}></Avatar>
			<span className="ml-s">{'Florinel Maierean'}</span>
		</Button >
	);
};`
			},
		},
	},
};

export const Truncate = () => {
	return (
		<div className="m-s p-m d-inline-flex align-items-center resizable-x border border-info border-dashed rounded">
			<Avatar name={"Really long username"}></Avatar>
			<C5s className="ml-s my-0 text-ellipsis-2">Really long username</C5s>
		</div>
	);
};
