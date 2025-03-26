import React from 'react';
import { mergeOverrides } from 'baseui';
import { StatefulPopover as BWStatefulPopover } from 'baseui/popover';
import { IDummyProps, State } from './typesStateful';
import { overrides as customOverrides } from './overrides';

export const StatefulPopover = (props: IDummyProps) => {
  const { showArrow = true, anchorProps, overrides, triggerType, autoFocus = false, ...rest } = props;

  return (
    <BWStatefulPopover
      showArrow={showArrow}
      {...rest}
      autoFocus={autoFocus}
      triggerType={triggerType}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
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
