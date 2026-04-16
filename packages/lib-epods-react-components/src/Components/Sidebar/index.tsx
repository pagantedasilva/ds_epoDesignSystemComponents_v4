import { ISmartProps } from './types';

export { CustomSidebar as Sidebar } from './view';
export { CustomSidebar as SideBar } from './view';

export { SidebarMultiItem } from './viewSidebarConnectedItems';
export { SidebarGroup } from './viewSidebarGroup';
export { SidebarItem } from './viewSidebarItem';
export { SidebarMenuItem } from './viewSidebarMenuItem';
export { SidebarSplitItem } from './viewSidebarSplitItem';

export type { SidebarItemProps, SidebarSplitItemProps, SidebarGroupProps } from './types';

export type SideBarProps = Omit<ISmartProps, 'css'>;
