import { ReactElement } from 'react';
import { DropdownSelectorOptionProps } from '../DropdownSelector/types';

export type CorporateHeaderStandardProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
} & React.ComponentPropsWithRef<any>;

export type CorporateHeaderProps = {
  menuButtonLabel: string;
} & CorporateHeaderStandardProps;

export type CorporateHeaderLogoProps = {
  title?: string;
  logoLabel: string;
  onTitleClick: (event) => void;
} & CorporateHeaderStandardProps;

export type MenuItemProps = {
  hideInMenu?: boolean;
} & React.ComponentProps<'div'>;

export type NavigationItemProps = {
  value?: string;
  notification?: number;
} & React.ComponentProps<'div'>;

export type LogoSectionProps = CorporateHeaderStandardProps & {
  title: string;
  onClick?: (event) => void;
} & React.ComponentProps<'div'>;

export type CorporateHeaderNavigationItemProps = CorporateHeaderStandardProps &
  NavigationItemProps &
  React.ComponentPropsWithRef<any>;

export type CorporateHeaderNavigationItemViewProps = {
  value?: string;
  hasChildren?: boolean;
  isSelected?: boolean;
  isPrevious?: boolean;
  notification?: number;
  onClick?: () => void;
} & React.ComponentProps<'div'>;

export type CorporateHeaderNavigationItemTabProps = {
  originalProps?: CorporateHeaderNavigationItemProps;
} & React.ComponentProps<'div'>;

export type CorporateHeaderSearchProps = {
  children?: ReactElement<DropdownSelectorOptionProps> | ReactElement<DropdownSelectorOptionProps>[];
  placeholder?: string;
  searchButtonLabel: string;
  onInputChange?: (query) => void;
  onSearchEnter?: (query) => void;
} & React.ComponentPropsWithRef<any>;
