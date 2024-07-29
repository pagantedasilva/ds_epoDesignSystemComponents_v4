import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Checkbox } from '../../../Checkbox';

interface SortableItemProps {
  id: string;
  column: any;
  hidden: boolean;
  toggleVisibility: () => void;
  orientation: 'vertical' | 'horizontal';
}

const SortableItem: React.FC<SortableItemProps> = ({ id, column, hidden, toggleVisibility, orientation }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    width: orientation === 'horizontal' ? 'auto' : 'calc(50% - 10px)',
    display: orientation === 'horizontal' ? 'inline-block' : 'block',
  };

  const handleChange = () => {
    toggleVisibility();
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="sortable-item">
      <Checkbox
        aria-label={`Checkbox ${id} label`}
        checked={!hidden}
        onChange={handleChange}
        size="compact"
        translate={undefined}
      >
        {column.columnDef.header}
      </Checkbox>
    </div>
  );
};

export default SortableItem;
