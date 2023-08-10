import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors, useDraggable, CollisionDetection as CollisionDetectionType, UniqueIdentifier, Modifiers, CancelDrop} from '@dnd-kit/core';
import { Coordinates } from '@dnd-kit/utilities';
import React, { useState, useMemo } from 'react';
import { DragIndicator } from '../../../Icons/DragIndicator';
import { Work } from '../../../Icons/Work';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Draggable, DraggableItem } from '../components/Draggable/Draggable';
import { Droppable } from '../components/Droppable';
import {useStyletron} from 'baseui';

import {rectSortingStrategy} from '@dnd-kit/sortable';
import { MultipleContainers, TRASH_ID } from '../components/MultipleContainers/MultipleContainers';
import { ConfirmModal } from '../components/ConfirmModal';

import { DndItem } from '../components/DndItem';
import {Checkbox} from '../../Checkbox';
import {Button} from '../../Button';
import { MoreVert } from "../../../Icons/MoreVert";
import { DropdownButton } from '../../Dropdown-button';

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

	const [css] = useStyletron();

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
				"addingS": true,
				"canAddS": true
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
				"addingS": true,
				"canAddS": true,
			}
		]
	});

	const [isChecked, setIsChecked] = useState(false);
	const [isIndeterminate, setIsUndeterminate] = useState(false);

	const selectedCount = useMemo(() => {
		let count = 0;
		let totalItems = 0;
		for (const container in items) {
			for (let itemIndex = 0; itemIndex < items[container].length; itemIndex++) {
				const itemPointer = items[container][itemIndex];
				totalItems++;
				if (itemPointer.isSelected) {
					count++;
				} else {
					setIsChecked(false)
				}
			}
		}
		if (count > 0 && count < totalItems) {
			setIsUndeterminate(true)
		} else {
			setIsUndeterminate(false)
		}
		return count;
	}, [items]);
	

	const handleSelecAll = (event) => {
		setIsChecked(!isChecked)
		for (const container in items) {
			for (let itemIndex = 0; itemIndex < items[container].length; itemIndex++) {
			  	const itemPointer = items[container][itemIndex];
				setItems((prevItems) => {
					const updatedItems = { ...prevItems };
					itemPointer.isSelected = !isChecked;
					return updatedItems;
				});
			}
		}
	}

	return (
		<div className={css({backgroundColor: '#E5E8EE', display: 'flex', flexDirection: 'column', gap: 'var(--epods--space-inset-m)', padding: 'var(--epods--space-inset-m)', maxWidth: '800px'})}>
			<div className={css({flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--epods--space-inset-s)'})}>
				<div className={css({flexDirection: 'row', display: 'flex', alignItems: 'center', gap: 'var(--epods--space-inset-s)'})}>
					<Checkbox isIndeterminate={isIndeterminate} checked={isChecked} onChange={event => handleSelecAll(event)}/>
					Selected items: {selectedCount}
				</div>
				
				<div className={css({flexDirection: 'row', display: 'flex', alignItems: 'center', gap: 'var(--epods--space-inset-s)'})}>
					<DropdownButton
						theme='secondary'
						aria-label="bulk actions options"
						styleListContainer={{ width: '300px'}}
						onItemSelect={(item: any) => console.log('selected item', item)}
						items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
					>Send to marker</DropdownButton>
					<Button theme='secondary'>Send to Class alloc</Button>
					<Button theme='secondary'>Clear</Button>
					<Button theme='secondary' startEnhancer={<MoreVert size="small" />}></Button>
				</div>

			</div>
			<MultipleContainers items={items} setItems={setItems} children={<DndItem />}/>
		</div>
	)
};

