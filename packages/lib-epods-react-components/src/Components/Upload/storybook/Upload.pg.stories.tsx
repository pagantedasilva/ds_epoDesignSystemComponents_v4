import React from 'react';
import { UploadDoc as Upload } from './UploadDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { DocFeedback as Feedback } from '../../Feedback/storybook/FeedbackDoc';
import { FileUpload, FileUploadProps } from '..';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/File-upload',
	component: FileUpload,
	argTypes: {
		data: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onSelect: { table: { disable: true } },
		nodeRenderer: { table: { disable: true } },
		onExpand: { table: { disable: true } },
		multiSelect: { table: { disable: true } },
		propagateSelect: { table: { disable: true } },
		propagateSelectUpwards: { table: { disable: true } },
		propagateCollapse: { table: { disable: true } },
		expandOnKeyboardSelect: { table: { disable: true } },
		togglableSelect: { table: { disable: true } },
		defaultExpandedIds: { table: { disable: true } },
		defaultSelectedIds: { table: { disable: true } },
		defaultDisabledIds: { table: { disable: true } },
		clickAction: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		inputRef: { table: { disable: true } },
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
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }`}
					</style>
					{/* <Title />*/}
					{/* <Subtitle /> */}
					{/* <Description />  */}
					<Primary />
					{/* <ArgsTable story={PRIMARY_STORY} /> */}
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = (args: FileUploadProps) => {
	const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

	const onUpload = () => {
		setIsUploadSuccessFull(true);
	};

	return (
		<div className="p-m">
			<div className="flex-grow-1">
				<Upload {...args} name="defaultUpload" onUpload={onUpload} accept="image/*" url="./upload.php" />
				<div style={{ paddingTop: '1.8rem' }}>
					{isUploadSuccessFull && (
						<Feedback text="" title="Success:" kind="positive">
							<div style={{ minWidth: 585 }}>Files uploaded</div>
						</Feedback>
					)}
				</div>
			</div>
		</div>
	);
};
