import React, { Component, useState } from 'react';
import { useStyletron } from 'styletron-react';
import { TabMenuButton } from '../TabMenuButton/TabMenuButton';
import { DndContext, KeyboardSensor, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../../../Contextmenu-next';
import { List } from '../../../../List';

const testId = 'session-tabs';

const _TabMenu = props => {
	// TODO: check if this state is necessary
	const [activeId, setActiveId] = useState(null);

	const activationConstraint = {
		delay: 150,
		tolerance: 5,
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
		setActiveId(event.active.id);
	}

	const handleDragOver = event => {
		if (event.over === null) {
			return;
		}

		const activeId = event.active.id;
		const overId = event.over.id;

		if (overId && activeId !== overId) {
			const { items, isReordering, setReordering, swapSession } = props;
			if (isReordering) {
				setReordering(false);
			}
			const oldIndex = items.findIndex(item => item.id === activeId);
			const newIndex = items.findIndex(item => item.id === overId);

			// if (!event.over || newIndex === oldIndex) {
			// 	makeTabVisible(oldIndex + 1, activeId);
			// 	return;
			// }
			swapSession(oldIndex, newIndex);
			// makeTabVisible(newIndex + 1, activeId);
		}
	};

	const handleDragEnd = () => {
		setActiveId(null);
	};

	const makeTabVisible = (tabIndex, itemId) => {
		const { items, activeItemId, activateTab, makeTabVisible } = props;
		const item = items.find(item => item.id === itemId);
		const isActive = item.id === activeItemId;
		const timeout = setTimeout(() => {
			makeTabVisible(tabIndex);
			if (!isActive) {
				activateTab(item.id, item.index);
			}
			clearTimeout(timeout);
		}, 0);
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
	const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
		id: item.id,
		disabled: !allowDnd,
	});

	const { menuProps, onContextMenu } = useContextMenu({ onShow, onHide });

	function onShow() {}
	function onHide() {}

	// TODO: Unify styles with styletron
	const style = {
		transform: CSS.Translate.toString(transform),
		transition,
		display: 'inline-flex',
		opacity: isDragging ? 0.5 : undefined,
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
						outline: '1px solid var(--epods--color-bg-primary) !important',
					},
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
					name={item.name}
					template={item.template}
					isActive={isActive}
					isDisabled={isDisabled}
					isTabEditing={tabEditing}
					onClick={e => {
						e.preventDefault();
						e.stopPropagation();
						return !isActive && !isDisabled ? activateTab(item.id, item.index) : null;
					}}
					editName={(name, tabElement) => {
						setTabEditing(false);
						item.editName(name)?.finally(() => onTabRenamed(tabElement));
					}}
					alignRight={alignDropdownToRight}
					sessionsCount={sessionsCount}
					removeActiveSession={removeActiveSession}
					cloneActiveSession={cloneActiveSession}
					navigateToDejavuFamily={navigateToDejavuFamily}
					activeSessionId={activeSessionId}
					isReordering={isReordering}
					dropdownOptions={dropdownOptions}
					onDropdownAction={onDropdownAction}
					allowEdit={allowEdit}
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
