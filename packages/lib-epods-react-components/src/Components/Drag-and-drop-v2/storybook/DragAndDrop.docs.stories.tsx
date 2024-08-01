import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Coordinates } from '@dnd-kit/utilities';
import React, { useState } from 'react';
import { DragIndicator } from '@epo/epods-svg-icons/lib/Icons/DragIndicator';
import { Work } from '@epo/epods-svg-icons/lib/Icons/Work';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Draggable, DraggableItem } from '../components/Draggable/Draggable';

export default {
  title: 'Experimental/DragAndDropV2',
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
