import React, { useState } from 'react';
import { PanelFooter, StatefulPanel, Panel } from '..';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { FormControl } from '../../Form-control';
import { Link } from '../../Link';
import MemoPanel, { DocPanel as _Panel, IPropTypes } from './PanelDoc';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PanelState } from 'baseui/accordion';
export default {
	title: 'Drupal/Information/Panel',
	component: Notification,
	argTypes: {
		title: { table: { category: 'Content' }, defaultValue: 'Panel header ' },
		headerEllipsis: { table: { category: 'Content', disable: true }, type: 'boolean', defaultValue: 'Panel header ' },
		children: { table: { disable: true } },
		//action: { table: { category: 'Content' } },
		//onAction: { table: { category: 'Content' } },
		onChange: { table: { disable: true } },
		onClick: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		disabled: { table: { disable: true } },
		expanded: { table: { disable: true } },
		withoutContainer: { table: { disable: true } },
		renderPanelContent: { table: { disable: true } },
		renderAll: { table: { disable: true } },
		'header-props': { table: { disable: true } },
		text: { table: { disable: true } },
		theme: { table: { disable: true } },
		link: { table: { disable: true } },
		externalLink: { table: { disable: true } },
		layout: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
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
    background: #333 !important;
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
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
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

export const PlaygroundLite = ({
	title = 'Panel header',
	expanded = true,
	onClick,
	onKeyDown,
	...args
}: IPropTypes) => {
	const [status, setStatus] = React.useState(true);
	const [detail, showDetail] = useState(false);
	const myref = React.createRef();
	const handleClick = (e: Event & KeyboardEvent) => {
		var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
		if (e.type == 'keydown') {
			if (code == ' ' || code == 'Enter') {
				setStatus(!status);
			}
		} else {
			setStatus(!status);
		}
	};

	return (
		<div
			className="p-m my-0"
			style={{
				width: '50rem',
				height: '25rem',
			}}
		>
			<Panel
				ref={myref}
				{...args}
				title={title}
				expanded={status}
				onClick={(e: any) => handleClick(e)}
				onKeyDown={(e: any) => handleClick(e)}
			>
				<p>
					Praesent condimentum ante ac ipsum aliquam, acscelerisque velit sagittis. Ut sit amet libero
					scelerisque, accumsan ante vitae, hendrerit tellus. Nullam metus est, vehicula a aliquet id,
					lobortis in mauris.
				</p>
				<div className={detail ? 'd-block' : 'd-none'}>
					<p style={{ background: 'var(--epods--color-bluegrey-50)' }} className="p-s bt-1">
						Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis
						nisl. Maecenas aliquet mauris ut tempus.
					</p>
				</div>
				<PanelFooter>
					<div>
						<Link as="button" onClick={() => showDetail(!detail)}>
							{detail ? 'Hide' : 'Show'} detail
						</Link>
					</div>
					<div className="d-flex align-items-center">
						<Button onClick={(e: any) => handleClick(e)}>Close</Button>
					</div>
				</PanelFooter>
			</Panel>
		</div>
	);
};
