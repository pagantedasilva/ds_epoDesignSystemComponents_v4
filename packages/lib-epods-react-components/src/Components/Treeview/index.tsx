import { TreeView as _TreeView } from './TreeView';
import { flattenTree, propagateSelectChange } from './TreeView/utils';

export const TreeView = _TreeView;
export {
	Label, LabelActions, LabelArrow,
	LabelCheckBox, LabelContainer, LabelIcon, LinkLabel, TreeItem,
	TreeItemElement
} from './TreeView/viewTreeItem';
export { flattenTree, propagateSelectChange };

