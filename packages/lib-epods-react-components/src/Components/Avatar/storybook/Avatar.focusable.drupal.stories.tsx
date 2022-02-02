//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Avatar, AvatarProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
export default {
	title: 'Drupal/Information/Avatar/Focusable',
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
		<span
			tabIndex={0} role='button'
			onClick={() => console.log("onclick event")}
			onKeyPress={() => console.log("onclick event")}
			className={\`d-inline-flex align-items-center rounded-sm \${css({
				cursor: 'pointer',
				':hover': { ...focusRing },
				':focus': { ...focusRing }
			})}\`
			}>
			<Avatar name={'Florinel Maierean'}></Avatar>
			<span className="ml-s">{'Florinel Maierean'}</span>
		</span >
	);
};`
			},
		},
	},
};

export const Example = () => {
	const [css] = useStyletron();
	return (
		<span
			tabIndex={0} role='button'
			onClick={() => console.log("onclick event")}
			onKeyPress={() => console.log("onclick event")}
			className={`d-inline-flex align-items-center rounded-sm ${css({
				cursor: 'pointer',
				':hover': { ...focusRing },
				':focus': { ...focusRing }
			})}`
			}>
			<Avatar name={'Florinel Maierean'}></Avatar>
			<span className="ml-s">{'Florinel Maierean'}</span>
		</span >
	);
};
