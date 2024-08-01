import React, { ReactNode } from 'react';
import { DragAndDrop, DragAndDropProps } from '..';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import {
  useSensor,
  MouseSensor,
  TouchSensor,
  KeyboardSensor,
  useSensors,
  DndContext,
  useDraggable,
} from '@dnd-kit/core';
import { Wrapper } from '../components';
import { Coordinates } from '@dnd-kit/utilities';
import { Axis, Draggable } from '../components/Draggable/Draggable';

export default {
  title: 'Experimental/DragAndDrop',
  component: DragAndDrop,
  argTypes: {
    'aria-label': { table: { disable: true } },
    'aria-describedby': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
    displayValueAtRangeIndex: { table: { disable: true } },
    formatDisplayValue: { table: { disable: true } },
    disabled: { table: { category: 'Theme and layout' } },
    ...getStorybookFormTableConfig,
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {},
    docs: {
      source: {
        type: 'code',
      },
      description: {
        component: '',
      },
    },
  },
};

interface DraggableItemProps {
  label: string;
  handle?: boolean;
  style?: React.CSSProperties;
  buttonStyle?: React.CSSProperties;
  axis?: Axis;
  top?: number;
  left?: number;
  children?: ReactNode;
}

function DraggableItem({ axis, label, style, top, left, handle, buttonStyle, children }: DraggableItemProps) {
  const { attributes, isDragging, listeners, setNodeRef, transform } = useDraggable({
    id: 'draggable',
  });

  return (
    <Draggable
      ref={setNodeRef}
      dragging={isDragging}
      handle={handle}
      label={label}
      listeners={listeners}
      style={{ ...style, top, left }}
      buttonStyle={buttonStyle}
      transform={transform}
      axis={axis}
      children={children}
      {...attributes}
    />
  );
}

export const DraggableStory = ({
  activationConstraint = {
    distance: 5,
  },
  axis,
  handle,
  label = 'Go ahead, drag me.',
  modifiers,
  style,
  buttonStyle,
}: any) => {
  const [{ x, y }, setCoordinates] = React.useState<Coordinates>({
    x: 0,
    y: 0,
  });
  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint,
  });
  const touchSensor = useSensor(TouchSensor, {
    activationConstraint,
  });
  const keyboardSensor = useSensor(KeyboardSensor, {});
  const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={({ delta }) => {
        setCoordinates(({ x, y }) => {
          return {
            x: x + delta.x,
            y: y + delta.y,
          };
        });
      }}
      modifiers={modifiers}
    >
      <Wrapper>
        <DraggableItem
          axis={axis}
          label={label}
          handle={handle}
          top={y}
          left={x}
          style={style}
          buttonStyle={buttonStyle}
          children={
            <>
              <input type="text" aria-label="Search" />
            </>
          }
        />
      </Wrapper>
    </DndContext>
  );
};

export const DnDVertical = (args: DragAndDropProps) => {
  return <DragAndDrop dndTemplate="Vertical" itemCount={10} />;
};

export const DnDHorizontal = (args: DragAndDropProps) => {
  return <DragAndDrop dndTemplate="Horizontal" itemCount={10} />;
};

export const DnDGrid = (args: DragAndDropProps) => {
  return <DragAndDrop dndTemplate="Grid" itemCount={6} columns={3} />;
};

export const DnDMultipleVertical = (args: DragAndDropProps) => {
  return <DragAndDrop dndTemplate="MultipleVertical" itemCount={10} />;
};
