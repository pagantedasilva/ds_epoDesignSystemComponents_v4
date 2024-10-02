// 1. Incluir componente en lib-epods-reacr-components-corporate/config-files/rollup.barrel.ts
// 2. Crear scss en lib-epods-reacr-components-corporate/src/Themes/CssFramework/components/

import React from 'react';
import { Link as BaseLink } from '@epo/epods-react-components/src/Components/Link';

import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components';
import { linkStyle } from './styles';

export type LinkProps = {
  children?: React.ReactNode;
  variant?: 'Standalone' | 'External' | 'List' | 'Inline';
  icon?: string;
  label?: string;
  url?: string;
  size?: string;
} & React.ComponentPropsWithRef<'span'>;

export const Link = React.forwardRef<HTMLSpanElement, LinkProps>((props, ref) => {
  const { variant = 'Standalone', children = '', icon = '', url = '#', size = 'Normal', ...rest } = props;

  let topMove;
  switch (variant) {
    case 'External':
      topMove = size === 'normal' ? '3px' : '2px';
      break;
    case 'Inline':
      topMove = size === 'normal' ? '0.5px' : '0px';
      break;
    case 'Standalone':
      topMove = size === 'normal' ? '4px' : '3px';
      break;
    default:
  }

  const [css] = useStyletron();

  const ScratchComponentAlignmentBorderRadius = {
    left: '0px 4px 4px 0px',
    right: '4px 0px 0px 4px',
  };

  const IconBefore = variant === 'External' && 'open_in_new';
  const MIconSize = size == 'normal' ? 'medium' : size;

  const content = (
    <span style={{ position: 'relative', top: topMove, display: 'inline-flex', alignItems: 'end' }}>
      {variant === 'List' && (
        <span className="mr-s">
          <MIcon icon={icon} size={MIconSize} style={{ height: '24px' }}></MIcon>
        </span>
      )}
      <span className={css(linkStyle(size, variant))}>
        <BaseLink
          href={url}
          size={size == 'normal' ? 'default' : 'mini'}
          iconBefore={IconBefore}
          // {...args}
        >
          {children}
        </BaseLink>
      </span>
    </span>
  );

  return variant === 'Standalone' || variant === 'List' ? <div>{content}</div> : <span>{content}</span>;
});
