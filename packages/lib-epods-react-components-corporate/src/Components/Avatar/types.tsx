import { AvatarProps as BaseAvatarProps } from '@epo/epods-react-components/lib/Components/Avatar';

export type AvatarProps = Omit<BaseAvatarProps, 'name'> & { shape?: 'square' | 'circle'; name?: string };
