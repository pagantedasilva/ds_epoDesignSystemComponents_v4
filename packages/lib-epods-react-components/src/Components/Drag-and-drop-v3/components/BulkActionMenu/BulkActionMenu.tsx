import React, { useState, useMemo } from 'react';
import { useStyletron } from 'styletron-react';
import { Checkbox } from '../../../Checkbox';
import { Button } from '../../../Button';
import { MoreVert } from '../../../../Icons/MoreVert';
import { DropdownButton } from '../../../Dropdown-button';

export function BulkActionMenu({ items, setItems }: any) {
  const [css] = useStyletron();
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
          setIsChecked(false);
        }
      }
    }
    if (count > 0 && count < totalItems) {
      setIsUndeterminate(true);
    } else {
      setIsUndeterminate(false);
    }
    return count;
  }, [items]);

  const handleSelecAll = (event) => {
    setIsChecked(!isChecked);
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
  };

  return (
    <div
      className={css({
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--epods--space-inset-s)',
      })}
    >
      <div
        className={css({
          flexDirection: 'row',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--epods--space-inset-s)',
        })}
      >
        <Checkbox isIndeterminate={isIndeterminate} checked={isChecked} onChange={(event) => handleSelecAll(event)} />
        Selected items: {selectedCount}
      </div>

      <div
        className={css({
          flexDirection: 'row',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--epods--space-inset-s)',
        })}
      >
        <DropdownButton
          theme="secondary"
          aria-label="bulk actions options"
          styleListContainer={{ width: '300px' }}
          onItemSelect={(item: any) => console.log('selected item', item)}
          items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
        >
          Send to marker
        </DropdownButton>
        <Button theme="secondary">Send to Class alloc</Button>
        <Button theme="secondary">Clear</Button>
        <Button theme="secondary" startEnhancer={<MoreVert size="small" />}></Button>
      </div>
    </div>
  );
}
