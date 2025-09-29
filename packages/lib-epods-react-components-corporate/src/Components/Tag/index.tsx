import React from 'react';
import { TagPropsBase } from './types';
//*/ Develop
import { Tag as BaseTag } from '@epo/epods-react-components/lib/Components/Tag';
import { marginSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { getIconSize, getOutline, getSize, getTextSize, _theme } from './styles';
/*/
//Build
import { Tag as BaseTag } from '@epo/ epods-react-components/lib/Components/Tag';
//*/

export type TagProps = TagPropsBase & React.ComponentPropsWithRef<'span'>;

//TODO need to be removed due to new Chip componet of UI kit v2
export const Tag = React.forwardRef((props: TagProps, ref) => {
  const { children, theme = 'light', outline = false, size = 'default', ...rest } = props;

  return (
    <BaseTag
      {...rest}
      {..._theme[theme]}
      ref={ref}
      overrides={{
        Root: {
          style: {
            ...getOutline(props),
            ...getSize(props),
            ...marginSize('0', '0', '0', '0'),
          },
        },
        Text: {
          style: {
            ...getTextSize(props),
          },
        },
        Action: {
          style: {
            ...getIconSize(props),
          },
        },
      }}
    >
      {children}
    </BaseTag>
  );
});
