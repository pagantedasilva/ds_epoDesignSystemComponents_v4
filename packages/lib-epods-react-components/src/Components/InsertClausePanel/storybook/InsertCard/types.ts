import { CardProps } from '../../../Card';

export type CustomCardHeaderProps = {
  size: 'compact' | 'mini';
  headerTitleContent: React.ReactNode;
  headerSecondaryContent?: React.ReactNode;
  headerActionButtons?: React.ReactNode;
  copyText?: string;
};

export type TInsertCardSize = 'compact' | 'mini';

export type InsertCardProps = CardProps & {
  footer?: React.ReactNode;
} & Omit<CustomCardHeaderProps, 'copyText'>;
