import React from 'react';
import { Tag } from 'baseui/tag';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { mergeOverrides } from 'baseui';
import meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    hoverColor,
    activeColor,
    actionHoverColor,
    actionActiveColor,
    actionIconColor,
    overrides,
    tagSize = 'default',
    //extracting this prop to not pass it into Base Tag with rest props and use it in our custom overrides.
    onActionKeyDown,
    ...rest
  } = props;

  const HTMLAttrs = getHTMLAttributes(props);
  const _hoverColor = !hoverColor && actionHoverColor ? actionHoverColor : hoverColor;
  const _activeColor = !activeColor && actionActiveColor ? actionActiveColor : activeColor;

  const defaultColors = {
    customColor: props.customColor,
    textColor: props.textColor,
    actionIconColor: props.actionIconColor || props.textColor,
    hoverColor: _hoverColor,
    activeColor: _activeColor,
  };

  return (
    <Tag
      data-epo={`epo-tag-${meta.version}`}
      ref={ref}
      title={props.title}
      overrides={
        overrides
          ? mergeOverrides(
              customOverrides(
                {
                  ...props,
                  ...defaultColors,
                },
                tagSize,
                onActionKeyDown,
                HTMLAttrs.dataProps,
                HTMLAttrs.ariaProps
              ),
              overrides
            )
          : customOverrides(
              {
                ...props,
                ...defaultColors,
              },
              tagSize,
              onActionKeyDown,
              HTMLAttrs.dataProps,
              HTMLAttrs.ariaProps
            )
      }
      {...rest}
    >
      {props.children}
    </Tag>
  );
});
