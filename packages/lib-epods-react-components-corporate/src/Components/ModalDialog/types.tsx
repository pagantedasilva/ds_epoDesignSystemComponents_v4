import { DialogProps as BaseDialogProps } from '@epo/epods-react-components/lib/Components/Dialog';

export type ModalSize = 'small' | 'large';

export type ModalDialogProps = Omit<BaseDialogProps, 'kind' | 'icon' | 'headerEllipsis'> & {
  size: ModalSize;
  icon?: string;
};

export const SizeMap: Record<NonNullable<ModalDialogProps['size']>, BaseDialogProps['size']> = {
  small: 'compact',
  large: 'default',
};
