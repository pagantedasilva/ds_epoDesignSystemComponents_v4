import React from 'react';
import { ISmartProps } from './types';


import { SidebarItemProps as _SidebarItemProps } from './types';
import { SidebarGroupProps as _SidebarGroupProps } from './types';
import { CustomSidebar, SidebarItem as _SidebarItem, SidebarGroup as _SidebarGroup } from './view-rewrite';
 
export type SidebarItemProps = _SidebarItemProps;
export type SidebarGroupProps = _SidebarGroupProps;
 
export type SideBarProps = ISmartProps;
 
export const Sidebar = CustomSidebar;
export const SideBar = CustomSidebar;
export const SidebarItem = _SidebarItem;
export const SidebarGroup = _SidebarGroup;