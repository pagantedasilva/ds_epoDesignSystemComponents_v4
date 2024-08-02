import { DraggableSyntheticListeners, useDraggable } from '@dnd-kit/core';
import { Transform } from '@dnd-kit/utilities';
import React, { forwardRef, ReactNode } from 'react';
import { DragIndicator } from '../../../../Icons/DragIndicator';

import './Draggable.module.scss';

export enum Axis {
  All,
  Vertical,
  Horizontal,
}

interface Props {
  axis?: Axis;
  dragOverlay?: boolean;
  dragging?: boolean;
  handle?: boolean;
  listeners?: DraggableSyntheticListeners;
  style?: React.CSSProperties;
  buttonStyle?: React.CSSProperties;
  transform?: Transform | null;
  children?: ReactNode;
}

interface DraggableItemProps {
  handle?: boolean;
  style?: React.CSSProperties;
  buttonStyle?: React.CSSProperties;
  axis?: Axis;
  top?: number;
  left?: number;
  children?: ReactNode;
}

export const Draggable = forwardRef<HTMLButtonElement, Props>(function Draggable(
  { axis, dragOverlay, dragging, handle, listeners, transform, style, buttonStyle, children, ...props },
  ref
) {
  return (
    <div
      className={`Draggable ${dragOverlay ? 'dragOverlay' : ''} ${dragging ? 'dragging' : ''} ${
        handle ? 'handle' : ''
      }`}
      style={
        {
          ...style,
          height: 'fit-content',
          width: 'fit-content',
          '--translate-x': `${transform?.x ?? 0}px`,
          '--translate-y': `${transform?.y ?? 0}px`,
        } as React.CSSProperties
      }
    >
      <button
        {...props}
        aria-label="Draggable"
        data-testid="draggable-item"
        {...(handle ? {} : listeners)}
        tabIndex={handle ? -1 : undefined}
        ref={ref}
        style={buttonStyle}
      >
        {handle ? <DragIndicator {...(handle ? listeners : {})}></DragIndicator> : null}
        {children}
      </button>
    </div>
  );
});

export const DraggableItem = ({ axis, style, top, left, handle, buttonStyle, children }: DraggableItemProps) => {
  const { attributes, isDragging, listeners, setNodeRef, transform } = useDraggable({
    id: 'draggable',
  });

  return (
    <Draggable
      ref={setNodeRef}
      dragging={isDragging}
      handle={handle}
      listeners={listeners}
      style={{ ...style, top, left }}
      buttonStyle={buttonStyle}
      transform={transform}
      axis={axis}
      children={children}
      {...attributes}
    />
  );
};
