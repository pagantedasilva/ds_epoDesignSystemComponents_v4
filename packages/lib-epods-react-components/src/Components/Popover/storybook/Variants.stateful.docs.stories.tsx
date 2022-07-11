import React from 'react';
import { Popover, StatefulPopover, StatefulPopoverProps } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { PopoverProps } from '..';
import { Button } from '../../Button';
export default {
	title: 'Overlays/StatefulPopover/Variants/Stateful',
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
				code: `export const Example = ({
	placement = 'right',
	initialState = { isOpen: false },
	dismissOnEsc = true,
	dismissOnClickOutside = true,
	ignoreBoundary = true,
	...args }: StatefulPopoverProps) => {
	return (
		<div style={{ height: "70px" }} className="mt-m">
			<StatefulPopover
				initialState={initialState}
				dismissOnEsc={dismissOnEsc}
				dismissOnClickOutside={dismissOnClickOutside}
				ignoreBoundary={ignoreBoundary}
				content={
					<PlaceholderComponent />
				}>
				<span className={"text-bold"}>
					Always open
				</span>
			</StatefulPopover>
		</div>
	);
}`
			}
		},
	},
};

export const Stateful = ({
	placement = 'right',
	initialState = { isOpen: false },
	dismissOnEsc = true,
	dismissOnClickOutside = true,
	ignoreBoundary = true,
	...args }: StatefulPopoverProps) => {
	return (
		<div style={{ height: "70px" }} className="mt-l p-m">
			<StatefulPopover
				placement={placement}
				initialState={initialState}
				dismissOnEsc={dismissOnEsc}
				dismissOnClickOutside={dismissOnClickOutside}
				ignoreBoundary={ignoreBoundary}
				content={({ close }: any) => (
					<>
						<PlaceholderComponent />
						<div className="text-right">
							<Button theme="tertiary" onClick={close} iconBefore="close">
								Close
							</Button>
						</div>
					</>
				)}>
				<Button>
					Stateful popover
				</Button>
			</StatefulPopover>
		</div>
	);
}