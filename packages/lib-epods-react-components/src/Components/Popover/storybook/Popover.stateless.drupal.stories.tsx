import React from 'react';
import { Popover } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { PopoverProps } from '../';
export default {
	title: 'Drupal/Overlays/StatefulPopover/Stateless',
	component: Popover,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const StatelessExample  = (args: PopoverProps) => {
	return (
		<div style={{height: "70px"}} className="mt-m">
			<Popover isOpen
				content={
					<PlaceholderComponent />
				}>
				<span className={"text-bold"}>
					Always open
				</span>
			</Popover>
		</div>
	);
}`
			}
		},
	},
};

export const Example = (args: PopoverProps) => {
	return (
		<div style={{ height: "70px" }} className="mt-m">
			<Popover isOpen
				content={
					<PlaceholderComponent />
				}>
				<span className={"text-bold"}>
					Always open
				</span>
			</Popover>
		</div>
	);
}