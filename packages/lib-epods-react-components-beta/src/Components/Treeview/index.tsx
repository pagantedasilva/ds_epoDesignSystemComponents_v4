import React from 'react';
import { StyleObject } from 'styletron-react';
import { styled, useStyletron } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { MIcon } from '../Icon';
import { TreeView as _TreeView } from './TreeView';
import { flattenTree, propagateSelectChange } from './TreeView/utils';

export const TreeView = _TreeView;
export { flattenTree };
export { TreeItem, TreeItemElement, LabelIcon, LabelArrow, LabelCheckBox } from './TreeView/viewTreeItem';
