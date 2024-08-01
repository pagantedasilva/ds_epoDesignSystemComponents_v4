import React, { useState, useEffect } from 'react';
import { DndContext, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { Button } from '../../../Button';
import { Popover } from '../../../Popover';
import SortableItem from './SortableItem';

interface SettingsPanelProps {
  allColumns: any[];
  hiddenColumns: string[];
  toggleColumnVisibility: (columnId: string) => void;
  reorderColumns: (newOrder: string[]) => void;
  orientation: 'vertical' | 'horizontal';
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  allColumns,
  hiddenColumns,
  toggleColumnVisibility,
  reorderColumns,
  orientation,
}) => {
  const [isOpenPopover, setIsOpenPopover] = useState<boolean>(false);
  const [items, setItems] = useState<string[]>([]);
  const fixedColumn = 'select';

  useEffect(() => {
    const filteredColumns = allColumns.filter((column) => column.id !== fixedColumn);
    setItems(filteredColumns.map((column) => column.id));
  }, [allColumns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = items.indexOf(active.id);
      const newIndex = items.indexOf(over.id);
      const newOrder = arrayMove(items, oldIndex, newIndex);
      setItems(newOrder);
      reorderColumns(newOrder);
    }
  };

  const sortingStrategy = orientation === 'horizontal' ? horizontalListSortingStrategy : verticalListSortingStrategy;

  return (
    <Popover
      isOpen={isOpenPopover}
      size="large"
      inverted
      placement="right"
      content={
        <div className="border border-light rounded py-m position-relative d-flex flex-wrap p-xs">
          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <SortableContext items={items} strategy={sortingStrategy}>
              {items.map((id) => {
                const column = allColumns.find((col) => col.id === id);
                if (!column) return null;

                return (
                  <SortableItem
                    key={id}
                    id={id}
                    column={column}
                    hidden={hiddenColumns.includes(id)}
                    toggleVisibility={() => toggleColumnVisibility(id)}
                    orientation={orientation}
                  />
                );
              })}
            </SortableContext>
          </DndContext>
        </div>
      }
      onClickOutside={() => setIsOpenPopover(false)}
      onClick={() => setIsOpenPopover(true)}
      onEsc={() => setIsOpenPopover(false)}
    >
      <Button
        theme="tertiary"
        className="ml-xxs"
        iconBefore="settings"
        aria-label="Show / Hide /Reorder columns"
        data-qa="show_hide_columns"
        text="Show / Hide / Reorder columns"
      />
    </Popover>
  );
};

export default SettingsPanel;
