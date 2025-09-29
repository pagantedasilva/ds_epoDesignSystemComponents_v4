import {
  PanelProps as BasePanelProps,
  StatefulPanelProps as BaseStatefulPanelProps,
} from '@epo/epods-react-components/lib/Components/Panel';

export type PanelProps = {
  subtitle?: string;
  children?: React.ReactNode;
  hideSectionBorder?: boolean;
} & Omit<
  BasePanelProps,
  | 'hideBorderRight'
  | 'hideBorderLeft'
  | 'hideVerticalSpacing'
  | 'hideHorizontalSpacing'
  | 'cardBackground'
  | 'secondLevel'
  | 'transparentContent'
  | 'hideSeparator'
  | 'hideShadow'
  | 'hideBorder'
  | 'hideBorderTop'
  | 'hideBorderBottom'
  | 'headerBackground'
  | 'contentBackground'
  | 'theme'
> & {
    headerIcon?: string;
  };

export type StatefulPanelProps = {
  hideSectionBorder?: boolean;
} & Omit<
  BaseStatefulPanelProps,
  | 'hideBorderRight'
  | 'hideBorderLeft'
  | 'hideVerticalSpacing'
  | 'hideHorizontalSpacing'
  | 'cardBackground'
  | 'secondLevel'
  | 'transparentContent'
  | 'hideSeparator'
  | 'hideShadow'
  | 'hideBorder'
  | 'hideBorderTop'
  | 'hideBorderBottom'
  | 'headerBackground'
  | 'contentBackground'
  | 'theme'
> & {
    headerIcon?: string;
  };

export type CorporateStatefulPanelProps = PanelProps &
  StatefulPanelProps & {
    subtitle?: string;
    children?: React.ReactNode;
  } & React.RefAttributes<unknown>;
