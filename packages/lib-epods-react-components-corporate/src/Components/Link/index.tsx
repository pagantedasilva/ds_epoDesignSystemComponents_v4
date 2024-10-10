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
  label?: string;
  url?: string;
  size?: string;
} & React.ComponentPropsWithRef<'span'>;

export const Link = React.forwardRef<HTMLSpanElement, LinkProps>((props, ref) => {
  const { variant = 'Standalone', children = '', icon = '', url = '#', size = 'Normal', className, ...rest } = props;

  const IconBefore = variant === 'External' && 'open_in_new';
  const MIconSize = size == 'normal' ? 'medium' : size; /// SHOULD BE A NUMBER, NOT medium
  const [css] = useStyletron();

  return (
    <span
      className={css(parentStyle(variant))}
      data-epo={`epo-link-${meta.version}`}
      {...{ part: `epo-link-${meta.version}` }}
    >
      {variant === 'List' && (
        <span className="mr-s">
          <MIcon icon={icon} size={MIconSize}></MIcon>
        </span>
      )}
      <span className={css(linkStyle(size, variant))}>
        <BaseLink
          href={url}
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
