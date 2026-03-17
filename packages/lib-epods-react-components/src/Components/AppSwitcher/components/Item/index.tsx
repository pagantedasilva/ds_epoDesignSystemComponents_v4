import React from 'react';
import { useStyletron } from 'styletron-react';
import { itemDragging, itemStyle, itemWrapperStyles, wrapper } from './styles';
import { ItemProps } from './types';

export const Item = React.memo(
  React.forwardRef<HTMLLIElement, ItemProps>(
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
