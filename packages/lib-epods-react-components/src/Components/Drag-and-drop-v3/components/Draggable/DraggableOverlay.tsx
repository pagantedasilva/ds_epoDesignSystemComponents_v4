// TODO: Research if it is necessary

import React, { ComponentProps } from 'react';
import { createPortal } from 'react-dom';
import { DragOverlay, useDndContext } from '@dnd-kit/core';
import { DropAnimation } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

import { Draggable } from './Draggable';

const dropAnimationConfig: DropAnimation = {
  keyframes({ transform }) {
    return [
      { transform: CSS.Transform.toString(transform.initial) },
      {
        transform: CSS.Transform.toString({
          ...transform.final,
          scaleX: 0.94,
          scaleY: 0.94,
        }),
      },
    ];
  },
};

interface Props {
  axis?: ComponentProps<typeof Draggable>['axis'];
  dropAnimation?: DropAnimation | null;
}

export function DraggableOverlay({ axis, dropAnimation = dropAnimationConfig }: Props) {
  const { active } = useDndContext();

  return createPortal(
    <DragOverlay dropAnimation={dropAnimation}>
      DragOverlay TEST
      {active ? <Draggable axis={axis} dragging dragOverlay /> : null}
    </DragOverlay>,
    document.body
  );
}
