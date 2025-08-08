import { DraggableSyntheticListeners } from '@dnd-kit/core';
import { Transform } from '@dnd-kit/utilities';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { itemDragging, itemStyle, itemWrapperStyles, wrapper } from './styles';

export interface Props {
  dragOverlay?: boolean;
  color?: string;
  disabled?: boolean;
  dragging?: boolean;
  handle?: boolean;
  handleProps?: any;
  height?: number;
  index?: number;
  fadeIn?: boolean;
  transform?: Transform | null;
  listeners?: DraggableSyntheticListeners;
  sorting?: boolean;
  style?: React.CSSProperties;
  transition?: string | null;
  wrapperStyle?: React.CSSProperties;
  value: React.ReactNode;
  className?: string;
  onRemove?(): void;
  renderItem?(args: {
    dragOverlay: boolean;
    dragging: boolean;
    sorting: boolean;
    index: number | undefined;
    fadeIn: boolean;
    listeners: DraggableSyntheticListeners;
    ref: React.Ref<HTMLElement>;
    style: React.CSSProperties | undefined;
    transform: Props['transform'];
    transition: Props['transition'];
    value: Props['value'];
  }): React.ReactElement;
}

export const Item = React.memo(
  React.forwardRef<HTMLLIElement, Props>(
    (
      {
        color,
        dragOverlay,
        dragging,
        fadeIn,
        handle,
        index,
        listeners,
        renderItem,
        sorting,
        style,
        transition,
        transform,
        value,
        wrapperStyle,
        className,
        ...props
      },
      ref
    ) => {
      const [css]: any = useStyletron();

      if (renderItem) {
        return renderItem({
          dragOverlay: Boolean(dragOverlay),
          dragging: Boolean(dragging),
          sorting: Boolean(sorting),
          index,
          fadeIn: Boolean(fadeIn),
          listeners,
          ref,
          style,
          transform,
          transition,
          value,
        });
      }

      return (
        <li
          className={css(wrapper())}
          style={itemWrapperStyles({ wrapperStyle, transition, transform, index, color })}
          ref={ref}
        >
          <div
            className={
              css({
                ...itemStyle(dragOverlay || false),
                ...itemDragging(dragging || false),
              }) +
              ' epods-switch-item ' +
              (!dragging && className ? ` ${className}` : '')
            }
            style={style}
            {...(!handle && listeners)}
            {...props}
          >
            {!dragging && value}
          </div>
        </li>
      );
    }
  )
);
