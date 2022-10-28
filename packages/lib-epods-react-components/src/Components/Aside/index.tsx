import React from 'react';
import { ISmartProps } from './types';
import { CustomSidebar } from './view';


export type SideBarProps = Omit<ISmartProps, 'css'>;

export const Sidebar = CustomSidebar;
export const SideBar = CustomSidebar;
