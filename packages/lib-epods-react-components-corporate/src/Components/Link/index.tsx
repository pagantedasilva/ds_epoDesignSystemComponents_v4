import React from 'react';
import { Link as BaseLink, LinkProps as BaseLinkProps } from '@epo/epods-react-components/lib/Components/Link';
import { useStyletron } from '@epo/epods-react-components';
import { ComponentWithAs } from '@epo/epods-react-components/lib/Utilities/types/As';
import { linkStyle } from './styles';

export type LinkProps = Omit<BaseLinkProps, 'size'>;

export const Link = React.forwardRef<ComponentWithAs<any, BaseLinkProps>, LinkProps>((props, ref) => {
  const { className, ...rest } = props;
  const [css] = useStyletron();

  return <BaseLink ref={ref} className={`${css({ ...linkStyle })} ${className}`} {...rest} />;
});
