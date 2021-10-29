import React from 'react';
import { TreeView as _TreeView } from './TreeView';
import { flattenTree, propagateSelectChange } from './TreeView/utils';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export const TreeView = _TreeView;
export { flattenTree, propagateSelectChange };
export {
	TreeItem,
	TreeItemElement,
	LabelIcon,
	LabelArrow,
	LabelCheckBox,
	Label,
	LabelActions,
	LabelContainer,
} from './TreeView/viewTreeItem';

export const TestTreeview = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<TreeView {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};
