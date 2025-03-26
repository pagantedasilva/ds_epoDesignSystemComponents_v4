import React from 'react';
import { ISmartProps } from './types';

import { SidebarItemProps as _SidebarItemProps } from './types';
import { SidebarSplitItemProps as _SidebarSplitItemProps } from './types';
import { SidebarGroupProps as _SidebarGroupProps } from './types';
import { CustomSidebar } from './view';

import { SidebarMultiItem as _SidebarMultiItem } from './viewSidebarConnectedItems';
import { SidebarGroup as _SidebarGroup } from './viewSidebarGroup';
import { SidebarItem as _SidebarItem } from './viewSidebarItem';
import { SidebarMenuItem as _SidebarMenuItem } from './viewSidebarMenuItem';

import { SidebarSplitItem as _SidebarSplitItem } from './viewSidebarSplitItem';

export type SidebarItemProps = _SidebarItemProps;
export type SidebarSplitItemProps = _SidebarSplitItemProps;
export type SidebarGroupProps = _SidebarGroupProps;

export type SideBarProps = Omit<ISmartProps, 'css'>;

export const Sidebar = CustomSidebar;
export const SideBar = CustomSidebar;
export const SidebarItem = _SidebarItem;
export const SidebarMultiItem = _SidebarMultiItem;
export const SidebarGroup = _SidebarGroup;
export const SidebarSplitItem = _SidebarSplitItem;
export const SidebarMenuItem = _SidebarMenuItem;
