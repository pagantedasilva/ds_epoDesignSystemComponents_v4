import { ReactNode } from 'react';
import { StyleObject } from '../../Themes';

export default interface ListItemProps {
  image?: ReactNode;
  eventP?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  date?: string;
  type?: 'Basic' | 'News' | 'Event' | 'FAQ' | 'Artist' | 'Procedural' | 'Publication' | 'Video';
  likes?: number;
  locationTags?: string[];
  breadCrumbs?: { label: string; action?: any }[];
  registration?: boolean;
  tags?: { label: string; action?: any }[];
  calendar?: Date;
  arrow?: boolean;
  download?: boolean;
  languages?: string[];
  simpleIcon?: string | boolean;
  actionsIcon?: { icon: string; action: any }[];
  header?: string;
  onKeyDown?: (e: any) => void;
  onClick?: (e?: any) => void;
  dataKbKey?: number;
  disableResponsiveness?: boolean;
  floatingActions?: boolean;
  rootClassName?: string;
  className?: string;
  mainContentClassName?: string;
  imageClassName?: string;
  overrides?: {
    title?: {
      style?: StyleObject;
    };
    chevron?: {
      size?: string;
    };
  };
}
