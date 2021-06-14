import React from 'react';

import { DocButtonGroup as _ButtonGroup, IPropTypes } from './ButtonGroupDoc';
import { Button } from '../../Button';
import { StatefulTooltip } from '../../Tooltip';
import { Popover } from '../../Popover';
import { StatefulMenu } from 'baseui/menu';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { MIcon } from '../../Icon';
import CheckIcon from '@material-ui/icons/Check';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight'

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Basics/Button-group',
	component: _ButtonGroup,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		shape: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
		children: { table: { disable: true } },
		mode: { table: { category: 'Control' } },
		selected: { table: { category: 'Control' } },
		onClick: { table: { disable: true } },
		ariaLabel: { table: { disable: true } },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						 .sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		if (index) {
			if (args.mode === 'checkbox') {
				if (!selected.includes(index)) {
					setSelected([...selected, index]);
				} else {
					setSelected(selected.filter(value => value !== index));
				}
			} else {
				setSelected(index);
			}
		}
	};

	return (
		<div className="p-m">
			<_ButtonGroup id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected} {...args}>
				<Button  startEnhancer={<CheckIcon className="icon-small" />}></Button>
				<Button shape="first">Option 01</Button>
				<Button startEnhancer={<CheckIcon className="icon-small" />}>Option 02</Button>
				<Button endEnhancer={<KeyboardArrowRightIcon className="icon-small" />}>Option 03</Button>
			</_ButtonGroup>
		</div>
	);
};
