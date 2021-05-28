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
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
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
				<div style={{ paddingTop: '18px' }}>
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
