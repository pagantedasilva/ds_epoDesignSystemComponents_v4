import React, { useRef, useState } from 'react';
import { useStyletron } from 'styletron-react';
import TabMenuButton from '../TabMenuButton/TabMenuButton';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../../../Contextmenu-next';
import { List } from '../../../../List';
import { restrictToHorizontalAxis } from '@dnd-kit/modifiers';
const testId = 'session-tabs';

const _TabMenu = props => {
	const activationConstraint = {
		distance: 1,
	};

	const mouseSensor = useSensor(MouseSensor, {
		activationConstraint,
	});

	const touchSensor = useSensor(TouchSensor, {
		activationConstraint,
	});

	const keyboardCodes = {
		start: ['Space'],
		cancel: ['Escape'],
		end: ['Space'],
	};

	const keyboardSensor = useSensor(KeyboardSensor, {
		keyboardCodes,
		coordinateGetter: sortableKeyboardCoordinates,
	});

	const sensors = useSensors(mouseSensor, touchSensor, keyboardSensor);

	function handleDragStart(event) {
		props.setActiveDndId(event.active.id);
	}

	const handleDragOver = event => {
		const activeId = event.active.id;
		const overId = event.over?.id;

		if (overId && activeId !== overId) {
			const { items, isReordering, setReordering, swapSession } = props;
			if (isReordering) {
				setReordering(false);
			}
			const oldIndex = items.findIndex(item => item.id === activeId);
			const newIndex = items.findIndex(item => item.id === overId);

			swapSession(oldIndex, newIndex);
		}
	};

	const handleDragEnd = () => {
		props.setActiveDndId(null);
	};

	const {
		items,
		activeItemId,
		activateTab,
		removeActiveSession,
		cloneActiveSession,
		sessionsCount,
		tabAlignRightMenuIndex,
		navigateToDejavuFamily,
		listRef,
		activeSessionId,
		onTabRenamed,
		isReordering,
		setReordering,
		dropdownOptions,
		contextMenuOptions,
		onDropdownAction,
		allowEdit,
		allowDnd,
		popoverRef,
	} = props;

	return (
		<DndContext
			onDragStart={handleDragStart}
			onDragOver={handleDragOver}
			onDragEnd={handleDragEnd}
			sensors={sensors}
			modifiers={[restrictToHorizontalAxis]}
		>
			<SortableContext items={items.map(item => item.id)}>
				<div
					style={{
						display: 'inline-block',
					}}
					data-testid={`${testId}-dropbox`}
				>
					<ul
						style={{
							position: 'relative',
							display: 'inline-block',
							listStyleType: 'none',
							listStylePosition: 'outside',
							margin: '0',
							padding: '0',
							whiteSpace: 'nowrap',
							pointerEvents: 'all',
						}}
						ref={listRef}
						data-name="sessions"
						data-testid={`${testId}-list`}
					>
						{items?.map((item, index) => {
							const isActive = item.id === activeItemId;
							const alignDropdownToRight =
								tabAlignRightMenuIndex !== null ? index + 1 >= tabAlignRightMenuIndex : false;
							return (
								<TabMenuRenderer
									key={item.id}
									item={item}
									isActive={isActive}
									isDisabled={item.disabled}
									activateTab={activateTab}
									onTabRenamed={onTabRenamed}
									alignDropdownToRight={alignDropdownToRight}
									sessionsCount={sessionsCount}
									removeActiveSession={removeActiveSession}
									cloneActiveSession={cloneActiveSession}
									navigateToDejavuFamily={navigateToDejavuFamily}
									activeSessionId={activeSessionId}
									isReordering={isReordering}
									dropdownOptions={dropdownOptions}
									contextMenuOptions={contextMenuOptions}
									onDropdownAction={onDropdownAction}
									allowEdit={allowEdit}
									allowDnd={allowDnd}
									popoverRef={popoverRef}
								/>
							);
						})}
					</ul>
				</div>
			</SortableContext>
		</DndContext>
	);
};

const TabMenuRenderer = ({
	item,
	isActive,
	isDisabled,
	alignDropdownToRight,
	sessionsCount,
	removeActiveSession,
	cloneActiveSession,
	navigateToDejavuFamily,
	activeSessionId,
	isReordering,
	dropdownOptions,
	contextMenuOptions,
	onDropdownAction,
	activateTab,
	onTabRenamed,
	allowEdit,
	allowDnd,
	popoverRef,
}) => {
	const [css] = useStyletron();
	const [tabEditing, setTabEditing] = useState(false);
	const [tabName, setTabName] = useState(item.name);

	const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
		id: item.id,
		disabled: !allowDnd || tabEditing,
	});

	const { menuProps, onContextMenu } = useContextMenu({ onShow, onHide });

	function onShow() {}
	function onHide() {}

	// TODO: Unify styles with styletron
	const style = {
		transform: CSS.Translate.toString(transform),
		transition,
		display: 'inline-flex',
	};

	const inputRef = useRef<HTMLInputElement>(null);
	const labelRef = useRef<HTMLSpanElement>(null);
	const tabRef = useRef<HTMLDivElement>(null);

	const handleInputBlur = (e: React.FocusEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>) => {
		const prevTarget = ((e as React.FocusEvent<HTMLInputElement>).relatedTarget as HTMLElement)?.parentNode
			?.previousSibling;
		if (prevTarget !== inputRef.current) {
			setTabEditing(false);
		}
		if (tabName === '') {
			setTabName(item.name);
		} else {
			setTabEditing(false);
			item.editName(tabName)?.finally(() => onTabRenamed(tabRef.current));
		}
	};

	const handleNameChange = (e: any) => {
		setTabName(e.target.value);
	};

	console.log('item.name', item.name);

	const handleInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleInputBlur(e);
		}
	};

	const handleClick = (e: React.MouseEvent) => {
		if (isActive && !tabEditing && e.target && (e.target === labelRef.current || e.target === tabRef.current)) {
			if (allowEdit) {
				setTabEditing(true);
			}
		}
		e.preventDefault();
		e.stopPropagation();
		if (isActive) {
			setTabEditing(true);
		} else if (!isDisabled) {
			return activateTab(item.id, item.index);
		}
		return null;
	};

	const handleEditName = (name, tabElement) => {
		setTabEditing(false);
		item.editName(tabName)?.finally(() => onTabRenamed(tabElement));
	};

	return (
		<>
			<li
				onContextMenu={
					isDisabled || !(contextMenuOptions?.length ?? dropdownOptions?.length) ? undefined : onContextMenu
				}
				key={item.id}
				className={css({
					color: isDisabled ? 'var(--epods--color-text-tab-disabled)' : 'var(--epods--color-grey-950)',
					listStyle: 'type: none',
					marginLeft: '0',
					textAlign: 'center',
					verticalAlign: 'bottom',
					fontSize: '100%',
					height: '36px',
					':focus': {
						borderBottom: '1px solid var(--epods--color-bg-primary) !important',
					},
					border: isDragging ? '1px solid var(--epods--color-bg-primary) !important' : undefined,
				})}
				ref={setNodeRef}
				style={style}
				{...attributes}
				{...listeners}
				data-testid={`${testId}-list-item`}
				tabIndex={isDisabled ? -1 : 0}
				onKeyPress={e => {
					if (e.key === 'Enter' && !item.disabled) {
						if (isActive) {
							setTabEditing(true);
						} else {
							activateTab(item.id, item.index);
						}
					}
				}}
			>
				<TabMenuButton
					popoverRef={popoverRef}
					id={item.id}
					name={tabName}
					isActive={isActive}
					isDisabled={isDisabled}
					isDragging={isDragging}
					isTabEditing={tabEditing}
					dropdownOptions={dropdownOptions}
					onDropdownAction={onDropdownAction}
					handleClick={handleClick}
					handleInput={handleInput}
					handleInputBlur={handleInputBlur}
					handleNameChange={handleNameChange}
					inputRef={inputRef}
					labelRef={labelRef}
					tabRef={tabRef}
				/>
			</li>
			<ContextMenu {...menuProps} closeOnClick>
				<ContextMenuItem>
					<List
						size={'compact' as any}
						styleListContainer={{ textAlign: 'left' }}
						hideFocusRing
						items={contextMenuOptions ?? dropdownOptions}
						onItemSelect={(item: any) => {
							onDropdownAction(item, item.id);
						}}
					/>
				</ContextMenuItem>
			</ContextMenu>
		</>
	);
};

export const TabMenu = React.forwardRef((props: any, ref) => <_TabMenu listRef={ref} {...props} />);
