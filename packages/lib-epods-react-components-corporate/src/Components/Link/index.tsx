import { Link as BaseLink } from '@epo/epods-react-components/src/Components/Link'; // change to lib
import React from 'react';

import { useStyletron } from '@epo/epods-react-components';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon'; // change to lib
import { linkStyle, parentStyle } from './styles';
import * as meta from '../../meta-data.json';

export type LinkProps = {
  children?: React.ReactNode;
  variant?: 'Standalone' | 'External' | 'List' | 'Inline';
  icon?: string;
  href?: string;
  size?: 'normal' | 'small';
} & React.ComponentPropsWithRef<'span'>;

export const Link = React.forwardRef<HTMLSpanElement, LinkProps>((props, ref) => {
  const { variant = 'Standalone', children = '', icon = '', href = '#', size = 'Normal', className, ...rest } = props;

  const IconBefore = variant === 'External' && 'open_in_new';
  const MIconSize = size == 'normal' ? '24px' : '20px';
  const [css] = useStyletron();

  return (
    <span
      className={css(parentStyle(variant))}
      data-epo={`epo-link-${meta.version}`}
      {...{ part: `epo-link-${meta.version}` }}
      ref={ref}
      {...rest}
    >
      {variant === 'List' && (
        <span className={`mr-s ${css({ height: MIconSize })}`}>
          <MIcon icon={icon} size={MIconSize}></MIcon>
        </span>
      )}
      <span className={css(linkStyle(size, variant))}>
        <BaseLink
          href={href}
          size={size == 'normal' ? 'default' : 'mini'}
          iconBefore={IconBefore}
          className={`${css({ ':focus': { borderRadius: '4px' } })} ${className}`}
        >
          {children}
        </BaseLink>
      </span>
    </span>
  );
});
