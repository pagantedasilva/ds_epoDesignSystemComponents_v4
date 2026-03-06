import { CardProps } from '../../../Card';

export type CustomCardHeaderProps = {
  size: 'compact' | 'mini';
  headerTitleContent: React.ReactNode;
  headerSecondaryContent?: React.ReactNode;
  headerActionButtons?: React.ReactNode;
  copyText?: string;
  copyButtonAriaLabel?: string;
};

export type TInsertCardSize = 'compact' | 'mini';

export type InsertCardProps = CardProps & {
  footer?: React.ReactNode;
  focusable?: boolean;
} & Omit<CustomCardHeaderProps, 'copyText'>;
