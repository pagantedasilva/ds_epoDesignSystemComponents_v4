import React, { SyntheticEvent } from 'react';
import { Chip } from '../../Chip';
import { ChipProps } from '../../Chip/types';
import { TabProps } from 'baseui/tabs';

export const TabElement = React.forwardRef<
  HTMLSpanElement,
  Omit<TabProps, 'onClick' | 'onKeyDown' | 'title'> & {
    $isActive?: boolean;
    size?: ChipProps['size'];
    setActiveKey?: React.Dispatch<React.SetStateAction<React.Key>>;
  } & Pick<ChipProps, 'title' | 'onKeyDown' | 'onClick'>
>((props, ref) => {
  const { $isActive, children, size = 'medium', setActiveKey, id, ...rest } = props;

  const tabKey = RegExp(/-([^-]+)$/).exec(id || '')?.[1];

  return (
    <Chip
      {...rest}
      size={size}
      ref={ref}
      onKeyDown={(e: SyntheticEvent<HTMLSpanElement> | Event) => {
        const key = (e as KeyboardEvent).key;
        if (key === ' ' || key === 'Enter') setActiveKey?.((prev) => tabKey ?? prev);
      }}
      className={$isActive ? 'bg-secondary' : ''}
    >
      <div className={$isActive ? 'text-inverted' : ''}>{children}</div>
    </Chip>
  );
});
