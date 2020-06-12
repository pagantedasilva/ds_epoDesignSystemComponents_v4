import { webComponentHoc } from '../../utils/hoc';
import { StSideBar } from '@epo/epods-react-components';
import { SideBarMixins } from './SideBarMixins';

//Attributes to change
const attrSideBar = [
	'title',
	'items',
	'name',
	'isExpanded',
	'widthExpanded',
	'alignItems',
	'collapseButton',
	'scrollable',
	'itemSelected',
];
export const sideBar = webComponentHoc('epo-side-bar', StSideBar, attrSideBar, SideBarMixins);
