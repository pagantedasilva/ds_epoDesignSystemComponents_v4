import React from 'react';
import { TagPropsBase } from './types';
//*/ Develop
import { Tag as BaseTag } from '@epo/epods-react-components/lib/Components/Tag';
/*/
//Build
import { Tag as BaseTag } from '@epo/ epods-react-components/lib/Components/Tag';
//*/

export type TagProps = TagPropsBase & React.ComponentPropsWithRef<'span'>;

export const Tag = React.forwardRef((props: TagProps, ref) => {
  const { children, theme = 'light', outline = false, ...rest } = props;

  const _theme = {
    light: {
      customColor: 'var(--epods--color-corporate-cool-grey-87)',
      hoverColor: 'var(--epods--color-corporate-cool-grey-87)',
      activeColor: 'var(--epods--color-corporate-cool-grey-87)',
      textColor: 'var(--epods--color-corporate-cool-grey-15)',
    },
    dark: {
      customColor: 'var(--epods--color-corporate-cool-grey-29)',
      hoverColor: 'var(--epods--color-corporate-cool-grey-29)',
      activeColor: 'var(--epods--color-corporate-cool-grey-29)',
      textColor: 'var(--epods--color-corporate-neutral-white)',
    },
  };

  const _outline = outline
    ? theme == 'light'
      ? { boxShadow: '0 0 0px 1px #333' }
      : { boxShadow: '0 0 0px 1px #FFF' }
    : {};

  return (
    <BaseTag
      {...rest}
      ref={ref}
      {..._theme[theme]}
      overrides={{
        Root: {
          style: {
            ..._outline,
            marginLeft: '0',
            marginRight: '0',
            marginTop: '0',
            marginBottom: '0',
          },
        },
      }}
    >
      {children}
    </BaseTag>
  );
});
