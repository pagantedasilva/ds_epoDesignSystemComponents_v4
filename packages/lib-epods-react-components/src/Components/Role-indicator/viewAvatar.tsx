import React from 'react';
import { useStyletron } from '../../Themes';
import { avatarStyles } from './styles';

export const RoleIndicatorAvatar = ({
  code,
  avatarProps = { className: '' },
  size,
  outlined = true,
}: { code?: string; avatarProps?: any; size?: string; outlined?: boolean } & Omit<
  React.ComponentProps<'div'>,
  'ref'
>) => {
  const { className, ...restAvatarProps } = avatarProps;
  const [css] = useStyletron();

  return (
    <div
      {...restAvatarProps}
      className={`${className} ${css(avatarStyles(size, !outlined))}`}
      data-testid="epo-role-code"
    >
      {code?.toUpperCase()}
    </div>
  );
};
