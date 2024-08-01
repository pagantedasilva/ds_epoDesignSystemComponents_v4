import { HTMLAttributes, MouseEvent, ReactNode, RefObject } from 'react';

export interface LabelViewProps {
  children?: React.ReactNode;
  icon?: string;
  tagColor?: string;
  submenu?: boolean;
}

interface Tag {
  color: string;
  name: string;
  [key: string]: string;
}

export interface TagSubMenuProps {
  tags?: Tag[];
  onClick?: (e: any, tag: Tag) => void;
  onCreateTag?: (name: string, color: string) => void;
}

export type SIZE = 'mini' | 'compact' | 'large' | 'default';

export type TTextDisplayMode = 'truncated' | 'wrapped';

export interface AnchorPoint {
  x: number;
  y: number;
}

export interface ContextMenuState {
  x: number;
  y: number;
  visible: boolean;
}

export interface ContextMenuProps extends HTMLAttributes<HTMLElement> {
  anchorPoint: AnchorPoint;
  visible: boolean;
  children?: ReactNode;
  onShow?: () => void;
  onHide?: () => void;
  closeOnClick?: boolean;
  size?: SIZE;
  textDisplayMode?: TTextDisplayMode;
  zIndex?: number | string;
}

export interface ContextMenuItemProps extends HTMLAttributes<HTMLElement> {
  disabled?: boolean;
  children: ReactNode;
}

export interface useContextMenuProps {
  onShow?: () => void;
  onHide?: () => void;
}
export interface BindMenuProps {
  visible: boolean;
  anchorPoint: AnchorPoint;
  ref: RefObject<HTMLDivElement>;
}
export interface ContextMenuReturn {
  menuProps: BindMenuProps;
  onContextMenu: (event: MouseEvent) => void;
  visibleOnPosition: (points: AnchorPoint) => void;
  closeContextMenu: () => void;
}

export interface ColorSelectorProps {
  setIsColorPickerVisible: (value: React.SetStateAction<boolean>) => void;
  setIsSliderColorPickerVisible: (value: React.SetStateAction<boolean>) => void;
  handleCreateTagClick: () => void;
  isSliderColorPickerVisible: boolean;
  colorPickerColor?: string;
  handleSelectedColor?: (color: { hex: React.SetStateAction<string> }, event: any) => void;
  handleSketchPickerClick?: () => void;
}

export interface ColorCircleProps {
  color?: string;
}

export interface ColorPickerWrapperProps {
  colorPickerColor?: string;
  handleSelectedColor?: (color: { hex: React.SetStateAction<string> }, event: any) => void;
  handleSketchPickerClick?: () => void;
}

export const DF = () => {};
