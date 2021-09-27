import React from 'react';

import { DocTag as _Tag, IPropTypes } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Tag, TagProps } from '..';
export default {
	title: 'Drupal/Information/Tag',
	component: Tag,
	argTypes: {
		closeable: { table: { category: 'Theme and layout' }, type: 'boolean' },
		disabled: { table: { category: 'Theme and layout' }, type: 'boolean' },
		isFocused: { table: { disable: true } },
		isHovered: { table: { disable: true } },
		variant: { table: { category: 'Theme and layout' } },
		/*kind: {
			table: { category: 'Theme and layout' },
			options: ['neutral', 'positive', 'warning', 'negative'],
			control: { type: 'select' },
		},*/
		customColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		textColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		actionHoverColor: { table: { disable: true } },
		actionActiveColor: { table: { disable: true } },
		hoverColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		activeColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		actionIconColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		children: { table: { disable: true } },
		title: { table: { disable: true } },
		onActionClick: { table: { disable: true } },
		onActionKeyDown: { table: { disable: true } },
		onClick: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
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

export const PlaygroundLite = (args: TagProps) => {
	const [showTag, setShowTag] = React.useState(true);
	return (
		<div className="p-m">
			{showTag && (
				<Tag {...args} onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
					{'This is a tag'}
				</Tag>
			)}
		</div>
	);
};
