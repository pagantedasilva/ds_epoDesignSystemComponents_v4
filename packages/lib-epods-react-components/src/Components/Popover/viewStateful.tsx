import React, { forwardRef } from 'react';
import { mergeOverrides } from 'baseui';
import { StatefulPopover as BWStatefulPopover } from 'baseui/popover';
import { IDummyProps } from './typesStateful';
import { overrides as customOverrides } from './overrides';

export const StatefulPopover = (props: IDummyProps) => {
  const { showArrow = true, anchorProps, overrides, triggerType, ...rest } = props;

  return (
    <BWStatefulPopover
      showArrow={showArrow}
      triggerType={triggerType}
      {...rest}
      overrides={overrides ? mergeOverrides(customOverrides(props) as any, overrides) : (customOverrides(props) as any)}
    >
      {anchorProps && (
        <div style={{ display: 'inline-flex' }} {...anchorProps}>
          {props.children}
        </div>
      )}
      {!anchorProps && props.children}
    </BWStatefulPopover>
  );
};
