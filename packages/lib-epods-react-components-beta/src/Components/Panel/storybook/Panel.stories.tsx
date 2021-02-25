import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Link } from '../../Link';
import MemoPanel, { DocPanel as Panel, IPropTypes } from './PanelDoc';

export default {
	title: 'Information/Panel',
	component: Panel,
	argTypes: {
		title: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		action: { table: { category: 'Content' } },
		onAction: { table: { category: 'Content' } },
		onChange: { table: { category: 'Events' } },
		onClick: { table: { category: 'Events' } },
		onKeyDown: { table: { category: 'Events' } },
		disabled: { table: { category: 'Control' } },
		expanded: { table: { category: 'Control' } },
		withoutContainer: { table: { category: 'Control' } },
		renderPanelContent: { table: { category: 'Control' } },
		renderAll: { table: { category: 'Control' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		...getStorybookFormTableConfig,
	},
	decorators: [
		Story => (
			<div style={{ width: '400px' }}>
				<Story />
			</div>
		),
	],
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ title = 'Here the title', ...args }: IPropTypes) => <Panel title={title} {...args} />;

export const ActionButton = ({ ...args }: IPropTypes) => (
	<Panel {...args} title={'Here the title '} expanded onAction={() => true} action="Action">
		Panel content 2
	</Panel>
);

export const CustomActionButton = ({ ...args }: IPropTypes) => (
	<Panel {...args} title={'Here the title '} expanded>
		Panel content 2
		<div className="d-flex justify-content-between align-items-center mt-m w-100">
			<div>
				<Link url="#">More info</Link>
			</div>
			<div className="d-flex align-items-center">
				<Button>Action</Button>
			</div>
		</div>
	</Panel>
);

export const Variants = (args: IPropTypes) => {
	const [value, setValue] = useState(false);
	const [css, theme] = useStyletron();

	return (
		<Panel
			{...args}
			onChange={(e: any) => setValue(e.expanded)}
			title={
				<div className={'d-flex justify-content-between align-items-center w-100 ' + css({ height: '18px' })}>
					<div>Here the title</div>
					<div className="d-flex align-items-center">
						<p className="mr-s my-0 brand-grey-color">{value ? '' : ' Some sumary '}</p>
						<Button
							theme="secondary"
							onClick={(e: any) => {
								e.stopPropagation();
							}}
						>
							action
						</Button>
					</div>
				</div>
			}
		>
			Panel content
		</Panel>
	);
};
