import { DraggableSyntheticListeners } from '@dnd-kit/core';
import { Transform } from '@dnd-kit/utilities';
import classNames from 'classnames';
import React, { forwardRef, ReactNode } from 'react';
// import { Handle } from '../Item/components/Handle';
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
  label?: string;
  listeners?: DraggableSyntheticListeners;
  style?: React.CSSProperties;
  buttonStyle?: React.CSSProperties;
  transform?: Transform | null;
  children?: ReactNode;
}

export const Draggable = forwardRef<HTMLButtonElement, Props>(function Draggable(
  { axis, dragOverlay, dragging, handle, label, listeners, transform, style, buttonStyle, children, ...props },
  ref
) {
  return (
    <div
      className={`Draggable ${dragOverlay && 'dragOverlay'} ${dragging && 'dragging'} ${handle && 'handle'}`}
      style={
        {
          ...style,
          '--translate-x': `${transform?.x ?? 0}px`,
          '--translate-y': `${transform?.y ?? 0}px`,
        } as React.CSSProperties
      }
    >
      <button
        {...props}
        aria-label="Draggable"
        data-cypress="draggable-item"
        {...(handle ? {} : listeners)}
        tabIndex={handle ? -1 : undefined}
        ref={ref}
        style={buttonStyle}
      >
        {/* {handle ? <Handle {...(handle ? listeners : {})} /> : null} */}
        {children}
      </button>
      {label ? <label>{label}</label> : null}
    </div>
  );
});
