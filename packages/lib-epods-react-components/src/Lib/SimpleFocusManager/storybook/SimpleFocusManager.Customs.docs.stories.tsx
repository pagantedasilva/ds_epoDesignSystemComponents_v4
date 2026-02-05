import React from 'react';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { ButtonGroup } from '../../../Components/Button-group';
import { Button } from '../../../Components/Button';
import { MIcon } from '../../../Components/Icon';

export default {
	title: 'Navigation/ItemList/Custom Items',
	component: Item,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		experimental: true,
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, {}, {}),
	},
};

export const CustomItems = () => {
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption } = useSelectHandler();

	const items = [
		{
			id: '0.1',
			label: (
				<div className="d-flex align-items-stretch">
					<div className="p-m bg-canvas mr-m">
						IMG
					</div>
					<div className="pt-s">
					<small>25/12/2024</small>
					<h4 className="m-0 mb-m mt-s">Item 001</h4>
					<p className="text-wrap"><b>Detail info: </b>Lorem salutandi eu mea, eam in soleat iriure assentior. Tamquam lobortis id qui.</p>
					</div>
				</div>
			),
		},
		{
			id: '0.2',
			label: (
				<div className="d-flex align-items-stretch">
					<div className="p-m bg-canvas mr-m">
						IMG
					</div>
					<div className="pt-s">
					<small>25/12/2024</small>
					<h4 className="m-0 mb-m mt-s">Item 002</h4>
					<p className="text-wrap"><b>Detail info: </b>Lorem salutandi eu mea, eam in soleat iriure assentior. Tamquam lobortis id qui.</p>
					</div>
				</div>
			),
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.2a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.2b');
					},
					'aria-label': 'Home action',
				},
			],
			customActions: <div>
				<MIcon icon="apps" />
			</div>
		},
		{
			id: '0.4',
			label: (
				<div className="d-flex align-items-stretch">
					<div className="p-m bg-canvas mr-m">
						IMG
					</div>
					<div className="pt-s">
					<small>25/12/2024</small>
					<h4 className="m-0 mb-m mt-s">Item 004</h4>
					<p className="text-wrap"><b>Detail info: </b>Lorem salutandi eu mea, eam in soleat iriure assentior. Tamquam lobortis id qui.</p>
					</div>
				</div>
			),
			disabled: true,
			customActions: <div>
				<MIcon icon="apps" />
			</div>
		},
		{
			id: '0.3',
			label: (
				<div className="d-flex align-items-stretch">
					<div className="p-m bg-canvas mr-m">
						IMG
					</div>
					<div className="pt-s">
					<small>25/12/2024</small>
					<h4 className="m-0 mb-m mt-s">Item 003</h4>
					<p className="text-wrap"><b>Detail info: </b>Lorem salutandi eu mea, eam in soleat iriure assentior. Tamquam lobortis id qui.</p>
					</div>
				</div>
			),
			customActions: (
				<div className="d-flex align-items-stretch">
				<div className="p-s d-flex flex-column gap-s">
					<Button aria-hidden="true" iconBefore="pin" className="force-square-width-based" shape='pill' theme="secondary"></Button>
					<Button aria-hidden="true" iconBefore="mode_edit" className="force-square-width-based" shape='pill' theme="secondary"></Button>
					<Button aria-hidden="true" iconBefore="tune" className="force-square-width-based" shape='pill' theme="secondary"></Button>
				</div>
				<div className="d-flex align-items-center">
					<MIcon icon="apps" />
				</div>
				</div>),
		},
	];

	return (
		<div
			className="d-flex align-items-stretch p-relative"
			style={{
				width: '400px',
			}}
		>
			<div className="p-s w-100" {...setupParent()}>
				{items.map((item, index) => {
					return (
						<Item
							key={item.id}
							id={item.id}
							label={item.label}
							actions={item.actions}
							disabled={item.disabled}
							customActions={item.customActions}
							mainButtonProps={{
								onClick: () => {
									console.log("Run action")
								},
								onKeyDown: (e) => {
									handleKeyDown(e, index, items.length);
								},
								'data-kb-key': index,
								className: "p-0"
							}}
							className={`${ items.length == index+1 ? "" : "border-bottom"}  border-light mb-s pb-s`}
							wrapperClassName="m-0 rounded-0"
						/>
					);
				})}
			</div>
		</div>
	);
};
