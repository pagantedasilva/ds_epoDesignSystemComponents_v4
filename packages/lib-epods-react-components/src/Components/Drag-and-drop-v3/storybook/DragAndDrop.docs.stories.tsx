import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors, useDraggable, CollisionDetection as CollisionDetectionType, UniqueIdentifier, Modifiers, CancelDrop} from '@dnd-kit/core';
import { Coordinates } from '@dnd-kit/utilities';
import React, { useState } from 'react';
import { DragIndicator } from '../../../Icons/DragIndicator';
import { Work } from '../../../Icons/Work';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Draggable, DraggableItem } from '../components/Draggable/Draggable';
import { Droppable } from '../components/Droppable';
import {useStyletron} from 'baseui';

///
import {rectSortingStrategy} from '@dnd-kit/sortable';
import { MultipleContainers, TRASH_ID } from '../components/MultipleContainers/MultipleContainers';
import { ConfirmModal } from '../components/ConfirmModal';

import { DndItem } from '../components/DndItem';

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

function DraggableItemNew({handle, id}: any) {
	const {isDragging, setNodeRef, listeners} = useDraggable({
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
			children={
				<DraggableChildren />
			}
		/>
	);
}

const DraggableChildren = () => {
	return <div>This is a children element</div>
}

function DroppableStory({
	containers = ['A'],
	collisionDetection,
	modifiers,
  }: Props) {
	const [css] = useStyletron();

	const [isDragging, setIsDragging] = useState(false);
	const [parent, setParent] = useState<UniqueIdentifier | null>(null);
  
	const item = <DraggableItemNew id={"01"}/>
	const item2 = <DraggableItemNew id={"02"}/>
	const item3 = <DraggableItemNew id={"03"}/>


  
	return (
	  <DndContext
		collisionDetection={collisionDetection}
		modifiers={parent === null ? undefined : modifiers}
		onDragStart={() => setIsDragging(true)}
		onDragEnd={({over}) => {
		  setParent(over ? over.id : null);
		  setIsDragging(false);
		}}
		onDragCancel={() => setIsDragging(false)}
	  >
		<div className={css({
			display: "flex",
			flexDirection: "row",
			gap: "48px",
			padding: "48px"
		})}>
			<div className={css({
				display: "flex",
				alignItems: "center",
			})}>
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
	return <DroppableStory />
}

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

///
export const Vertical = () => {

	const [itemsOld, setItemsOld ] = useState({
		"A": [
			"A1",
			"A2",
			"A3",
			"A4",
			"A5"
		],
		"B": [
			"B1",
			"B2",
			"B3",
			"B4",
			"B5"
		],
		"C": [
			"C1",
			"C2",
			"C3",
			"C4",
			"C5"
		],
		"D": [
			"D1",
			"D2",
			"D3",
			"D4",
			"D5"
		]
	});
	
	const [items, setItems ] = useState({
		"A": [
			{
				"itemId": "A1",
				"isSelected": false,
			},
			{
				"itemId": "A2",
				"isSelected": false,
			},
			{
				"itemId": "A3",
				"isSelected": false,
			},
			{
				"itemId": "A4",
				"isSelected": false,
			},
			{
				"itemId": "A5",
				"isSelected": false,
			}
		],
		"B": [
			{
				"itemId": "B1",
				"isSelected": false,
			},
			{
				"itemId": "B2",
				"isSelected": false,
			},
			{
				"itemId": "B3",
				"isSelected": false,
			},
			{
				"itemId": "B4",
				"isSelected": false,
			},
			{
				"itemId": "B5",
				"isSelected": false,
			}
		],
		"C": [
			{
				"itemId": "C1",
				"isSelected": false,
			},
			{
				"itemId": "C2",
				"isSelected": false,
			},
			{
				"itemId": "C3",
				"isSelected": false,
			},
			{
				"itemId": "C4",
				"isSelected": false,
			},
			{
				"itemId": "C5",
				"isSelected": false,
			}
		],
		"D": [
			{
				"itemId": "D1",
				"isSelected": false,
			},
			{
				"itemId": "D2",
				"isSelected": false,
			},
			{
				"itemId": "D3",
				"isSelected": false,
			},
			{
				"itemId": "D4",
				"isSelected": false,
			},
			{
				"itemId": "D5",
				"isSelected": false,
			}
		]
	});

	return <MultipleContainers items={items} setItems={setItems} vertical children={<DndItem />}/>
};

export const BasicSetup = () => <MultipleContainers />;

export const DragHandle = () => <MultipleContainers handle />;

export const ManyItems = () => (
  <MultipleContainers
    containerStyle={{
      maxHeight: '80vh',
    }}
    itemCount={15}
    scrollable
  />
);

export const TrashableItems = ({confirmDrop}: {confirmDrop: boolean}) => {
  const [activeId, setActiveId] = React.useState<UniqueIdentifier | null>(null);
  const resolveRef = React.useRef<(value: boolean) => void>();

  const cancelDrop: CancelDrop = async ({active, over}) => {
    if (over?.id !== TRASH_ID) {
      return true;
    }

    setActiveId(active.id);

    const confirmed = await new Promise<boolean>((resolve) => {
      resolveRef.current = resolve;
    });

    setActiveId(null);

    return confirmed === false;
  };

  return (
    <>
      <MultipleContainers
        cancelDrop={confirmDrop ? cancelDrop : undefined}
        trashable
      />
      {activeId && (
        <ConfirmModal
          onConfirm={() => resolveRef.current?.(true)}
          onDeny={() => resolveRef.current?.(false)}
        >
          Are you sure you want to delete "{activeId}"?
        </ConfirmModal>
      )}
    </>
  );
};

TrashableItems.argTypes = {
  confirmDrop: {
    name: 'Request user confirmation before deletion',
    defaultValue: false,
    control: {type: 'boolean'},
  },
};

export const Grid = () => (
  <MultipleContainers
    columns={2}
    strategy={rectSortingStrategy}
    wrapperStyle={() => ({
      width: 150,
      height: 150,
    })}
  />
);

export const VerticalGrid = () => (
  <MultipleContainers
    columns={2}
    itemCount={5}
    strategy={rectSortingStrategy}
    wrapperStyle={() => ({
      width: 150,
      height: 150,
    })}
    vertical
  />
);
