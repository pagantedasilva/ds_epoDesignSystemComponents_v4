import React from 'react';

import { Popover as BasePopover } from '@epo/epods-react-components/lib/Components/Popover';
import { mergeOverrides } from 'baseui';
import { overrides as customOverrides } from './overrides';
import { PlacementMap, PopoverProps } from './types';
import { useStyletron } from 'styletron-react';
import { closeIconWrapperStyles } from './styles';
import { IconButton } from '../IconButton';

export const Popover = React.forwardRef((props: PopoverProps, ref) => {
  const { overrides, placement = 'auto', showCloseIcon = false, onCloseIconClick, content, ...rest } = props;

  const [css] = useStyletron();

  const renderContent = () => {
    if (!showCloseIcon) return content;

    const renderedContent = typeof content === 'function' ? content() : content;

    return (
      <div>
        <div className={css(closeIconWrapperStyles)}>
          <IconButton icon="close" onClick={(e) => onCloseIconClick?.(e)} size="small" theme="minimal" />
        </div>

        <div>{renderedContent}</div>
      </div>
    );
  };

  return (
    <BasePopover
      inverted
      {...rest}
      ref={ref}
      overrides={overrides ? mergeOverrides(customOverrides, overrides) : customOverrides}
      placement={PlacementMap[placement]}
      content={renderContent()}
    />
  );
});
