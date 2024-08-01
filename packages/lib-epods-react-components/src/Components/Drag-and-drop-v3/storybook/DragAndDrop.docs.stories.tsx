import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  useDraggable,
  CollisionDetection as CollisionDetectionType,
  UniqueIdentifier,
  Modifiers,
} from '@dnd-kit/core';
import { Coordinates } from '@dnd-kit/utilities';
import React, { useState } from 'react';
import { DragIndicator } from '@epo/epods-svg-icons/lib/Icons/DragIndicator';
import { Work } from '@epo/epods-svg-icons/lib/Icons/Work';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Draggable, DraggableItem } from '../components/Draggable/Draggable';
import { Droppable } from '../components/Droppable';
import { useStyletron } from 'baseui';

import { MultipleContainers } from '../components/MultipleContainers/MultipleContainers';

import { DndItem } from '../components/DndItem';
import { BulkActionMenu } from '../components/BulkActionMenu';

export default {
  title: 'Experimental/DragAndDropV3',
  component: Draggable,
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

interface Props {
  collisionDetection?: CollisionDetectionType;
  containers?: string[];
  modifiers?: Modifiers;
  value?: string;
}

function DraggableItemNew({ handle, id }: any) {
  const { isDragging, setNodeRef, listeners } = useDraggable({
    id: id,
  });

  return (
    <Draggable
      dragging={isDragging}
      ref={setNodeRef}
      handle={handle}
      listeners={listeners}
      style={{
        opacity: isDragging ? 0 : undefined,
      }}
      children={<DraggableChildren />}
    />
  );
}

const DraggableChildren = () => {
  return <div>This is a children element</div>;
};

function DroppableStory({ containers = ['A'], collisionDetection, modifiers }: Props) {
  const [css] = useStyletron();

  const [isDragging, setIsDragging] = useState(false);
  const [parent, setParent] = useState<UniqueIdentifier | null>(null);

  const item = <DraggableItemNew id={'01'} />;
  const item2 = <DraggableItemNew id={'02'} />;
  const item3 = <DraggableItemNew id={'03'} />;

  return (
    <DndContext
      collisionDetection={collisionDetection}
      modifiers={parent === null ? undefined : modifiers}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={({ over }) => {
        setParent(over ? over.id : null);
        setIsDragging(false);
      }}
      onDragCancel={() => setIsDragging(false)}
    >
      <div
        className={css({
          display: 'flex',
          flexDirection: 'row',
          gap: '48px',
          padding: '48px',
        })}
      >
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
          })}
        >
          {parent === null ? item : null}
        </div>

        {containers.map((id) => (
          <Droppable key={id} id={id} dragging={isDragging}>
            {parent === id ? item : null}
          </Droppable>
        ))}
      </div>
    </DndContext>
  );
}

export const DroppableComponent = () => {
  return <DroppableStory />;
};

export const DraggableComponent = ({ activationConstraint, axis, handle, modifiers, style, buttonStyle }) => {
  const [{ x, y }, setCoordinates] = useState<Coordinates>({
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
      <style>
        {`
          .card .drag-indicator {
            display: none;
          }

          .card:hover > .drag-indicator {
            display: block;
          }

		  .card:hover {
			background-color: var(--epods--color-draggable-hover-background) !important;
		  }

		  .dragging .card {
			background-color: #fff !important;
		  }

        `}
      </style>
      <DraggableItem
        axis={1}
        handle={handle}
        top={y}
        left={x}
        style={style}
        buttonStyle={buttonStyle}
        children={
          <>
            <div
              className="card"
              style={{
                width: '84px',
                height: '116px',
                padding: '8px',
                background: '#fff',
                position: 'relative',
              }}
            >
              <DragIndicator
                className="drag-indicator"
                style={{
                  position: 'absolute',
                  top: '7px',
                  left: '6px',
                  marginLeft: '-6px',
                  marginTop: '-2px',
                }}
              ></DragIndicator>
              <div style={{ padding: '16px 0' }}>
                <Work></Work>
              </div>
              <div className="card__text">
                <p
                  className="m-0"
                  style={{
                    lineHeight: '14px',
                  }}
                >
                  App or service
                </p>
              </div>
            </div>
          </>
        }
      />
    </DndContext>
  );
};

export const Vertical = () => {
  const [css] = useStyletron();

  const [items, setItems] = useState({
    A: [
      {
        itemId: 'A1',
        children: <p>Custom Item</p>,
        isSelected: false,
      },
      {
        itemId: 'A2',
        isSelected: false,
      },
      {
        itemId: 'A3',
        isSelected: false,
      },
      {
        itemId: 'A4',
        isSelected: false,
      },
      {
        itemId: 'A5',
        isSelected: false,
        addingS: true,
        canAddS: true,
      },
    ],
    B: [
      {
        itemId: 'B1',
        isSelected: false,
      },
      {
        itemId: 'B2',
        isSelected: false,
      },
      {
        itemId: 'B3',
        isSelected: false,
      },
      {
        itemId: 'B4',
        isSelected: false,
      },
      {
        itemId: 'B5',
        children: <p>Custom Item</p>,
        isSelected: false,
      },
    ],
    C: [
      {
        itemId: 'C1',
        isSelected: false,
      },
      {
        itemId: 'C2',
        isSelected: false,
      },
      {
        itemId: 'C3',
        isSelected: false,
      },
      {
        itemId: 'C4',
        isSelected: false,
      },
      {
        itemId: 'C5',
        isSelected: false,
      },
    ],
    D: [
      {
        itemId: 'D1',
        children: <p>Custom Item</p>,
        isSelected: false,
      },
      {
        itemId: 'D2',
        isSelected: false,
      },
      {
        itemId: 'D3',
        isSelected: false,
      },
      {
        itemId: 'D4',
        children: <p>Custom Item</p>,
        isSelected: false,
      },
      {
        itemId: 'D5',
        isSelected: false,
        addingS: true,
        canAddS: true,
      },
    ],
  });

  return (
    <div
      className={css({
        backgroundColor: '#E5E8EE',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--epods--space-inset-m)',
        padding: 'var(--epods--space-inset-m)',
        maxWidth: '800px',
      })}
    >
      <BulkActionMenu items={items} setItems={setItems} />
      <MultipleContainers items={items} setItems={setItems} children={<DndItem />} />
    </div>
  );
};
