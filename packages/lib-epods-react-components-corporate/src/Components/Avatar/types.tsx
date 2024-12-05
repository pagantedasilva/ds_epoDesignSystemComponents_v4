import { AvatarProps as BaseAvatarProps } from '@epo/epods-react-components/lib/Components/Avatar';

export type AvatarProps = Omit<BaseAvatarProps, 'name' | 'size' | 'icon'> & {
  shape?: 'square' | 'circle';
  name?: string;
  size?: 'small' | 'normal' | 'large' | string;
  icon?: boolean;
};
