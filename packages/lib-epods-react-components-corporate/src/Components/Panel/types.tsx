import {
  PanelProps as BasePanelProps,
  StatefulPanelProps as BaseStatefulPanelProps,
} from '@epo/epods-react-components/lib/Components/Panel';

export type PanelProps = Omit<
  BasePanelProps,
  | 'hideBorderRight'
  | 'hideBorderLeft'
  | 'hideVerticalSpacing'
  | 'hideHorizontalSpacing'
  | 'cardBackground'
  | 'secondLevel'
  | 'transparentContent'
  | 'hideShadow'
  | 'hideBorder'
  | 'hideBorderTop'
  | 'hideBorderBottom'
  | 'headerBackground'
  | 'contentBackground'
  | 'theme'
> & {
  theme?: 'default' | 'light-grey' | 'dark-grey';
  headerIcon?: string;
};

export type StatefulPanelProps = Omit<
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
  theme?: 'default' | 'light-grey' | 'dark-grey';
  headerIcon?: string;
};

export type CorporateStatefulPanelProps = PanelProps &
  StatefulPanelProps & {
    subtitle?: string;
    children?: React.ReactNode;
  } & React.RefAttributes<unknown>;
