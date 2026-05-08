import React, { ComponentProps } from 'react';
import { StyledThumb } from 'baseui/slider';
import { handleKeyDown } from './utils';

type StyledThumbProps = ComponentProps<typeof StyledThumb>;

export const ThumbWithKey = React.forwardRef((props: StyledThumbProps, ref: React.Ref<HTMLDivElement>) => {
  const { $style, className, style, $thumbIndex, $min, $max, $value, onChange, onKeyDown, $disabled, ...rest } = props;

  return (
    <StyledThumb
      {...rest}
      ref={ref}
      $style={$style}
      style={style}
      className={className}
      $thumbIndex={$thumbIndex}
      $disabled={$disabled}
      onKeyDown={(e: React.KeyboardEvent) => {
        handleKeyDown(e, $value, $thumbIndex, onChange, $min, $max, onKeyDown, $disabled);
      }}
    />
  );
});
