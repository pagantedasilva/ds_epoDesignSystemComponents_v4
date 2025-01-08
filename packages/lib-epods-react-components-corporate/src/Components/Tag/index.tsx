import React from 'react';
import { TagPropsBase } from './types';
//*/ Develop
import { Tag as BaseTag } from '@epo/epods-react-components/lib/Components/Tag';
import { marginSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
/*/
//Build
import { Tag as BaseTag } from '@epo/ epods-react-components/lib/Components/Tag';
//*/

export type TagProps = TagPropsBase & React.ComponentPropsWithRef<'span'>;

export const Tag = React.forwardRef((props: TagProps, ref) => {
  const { children, theme = 'light', outline = false, size = 'compact', ...rest } = props;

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

  // const _size =
  //   size == 'compact'
  //     ? {
  //         fontSize: 'var(--epods--font-size-c6)',
  //         lineHeight: 'var(--epods--line-height-c6)',
  //         height: '20px',
  //         paddingRight: 'var(--epods--space-inset-s)',
  //         paddingLeft: 'var(--epods--space-inset-s)',
  //         fontFamily: 'var(--epods--font-base-semibold)',
  //       }
  //     : {};

  // const _sizeText =
  //   size == 'compact'
  //     ? {
  //         fontSize: 'inherit',
  //         lineHeight: 'inherit',
  //         fontFamily: 'inherit',
  //       }
  //     : {};

  return (
    <BaseTag
      {...rest}
      ref={ref}
      {..._theme[theme]}
      overrides={{
        Root: {
          style: {
            ..._outline,
            // ..._size,
            ...marginSize('0', '0', '0', '0'),
          },
        },
        Text: {
          style: {
            // ..._sizeText,
          },
        },
      }}
    >
      {children}
    </BaseTag>
  );
});
