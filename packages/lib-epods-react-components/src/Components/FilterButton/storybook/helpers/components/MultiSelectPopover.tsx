import React from 'react';
import { StatefulPopover } from '../../../../Popover';
import { Input } from '../../../../Input';
import { Button, ButtonProps } from '../../../../Button';
import { Checkbox } from '../../../../Checkbox';
import { Link } from '../../../../Link';
import { ArrayItemsT } from '../../../../Dropdown-button/types';
import { useDropdownItems } from '../hooks/useDropdownItems';
import { FILTER_BUTTON_LABEL, getChevron } from '../functions/utils';
import { Badge } from '../../../../Badge';
import { FocusManager, ArrowDirection } from '../../../../../Lib/FocusManager';
import { ReactFocusLock } from '../../../../../Themes';
import { checkboxOverrides, popoverOverrides } from '../styles/overrides';

interface PopoverContentProps {
  initialItems: ArrayItemsT;
  appliedItems: ArrayItemsT;
  onApply: (items: ArrayItemsT) => void;
  withSearch?: boolean;
  close: () => void;
  size?: ButtonProps['size'];
}

/**
 * Content of the `multi-select` filter button.
 * Uses `ReactFocusLock` and `FocusManager` for proper keyboard navigation.
 * Provides an optional search `Input` for more complex filter button patterns.
 */
const PopoverContent = ({ initialItems, appliedItems, onApply, withSearch, close, size }: PopoverContentProps) => {
  const { items, toggleItem, selectAllItems, resetItems, selectedItems, areAllSelected, isIndeterminate } =
    useDropdownItems(
      initialItems.map((item) => ({
        ...item,
        checked: appliedItems.some((applied) => applied.id === item.id),
        timestamp: appliedItems.find((applied) => applied.id === item.id)?.timestamp ?? null,
      }))
    );

  const [query, setQuery] = React.useState('');

  const visibleItems = items.filter((item) => item.label?.toLowerCase().includes(query.toLowerCase()));

  return (
    <ReactFocusLock autoFocus returnFocus>
      <div className="d-flex flex-column gap-s" style={{ width: '215px' }}>
        {withSearch && (
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            iconBefore="search"
            placeholder="Search"
            aria-label="Search"
            clearable
            size={size}
          />
        )}
        <div className="d-flex flex-column w-100" style={{ maxHeight: '210px', overflowY: 'auto' }}>
          <FocusManager direction={ArrowDirection.UpDown} enableLooping whitelistSelector="label input">
            <Checkbox
              size={size}
              overrides={checkboxOverrides}
              checked={areAllSelected}
              isIndeterminate={isIndeterminate}
              onChange={() => (areAllSelected ? resetItems() : selectAllItems())}
              isListItem
            >
              Select all
            </Checkbox>
            {visibleItems.map((item) => (
              <Checkbox
                size={size}
                overrides={checkboxOverrides}
                key={item.id}
                checked={!!item.checked}
                onChange={() => toggleItem(item)}
                isListItem
              >
                {item.label}
              </Checkbox>
            ))}
          </FocusManager>
        </div>

        <hr className="w-100 m-0" />

        <div className="d-flex align-items-center justify-content-between">
          <FocusManager direction={ArrowDirection.LeftRight} enableLooping>
            <Link as="button" onClick={resetItems} size={size}>
              Clear all
            </Link>
            <div className="d-flex gap-s">
              <Button size={size} theme="secondary" onClick={close}>
                Cancel
              </Button>
              <Button
                size={size}
                onClick={() => {
                  onApply(selectedItems);
                  close();
                }}
              >
                Apply
              </Button>
            </div>
          </FocusManager>
        </div>
      </div>
    </ReactFocusLock>
  );
};

/**
 * Button with a custom label and a conditional `Badge` component.
 */
const ButtonLabel = React.forwardRef<HTMLDivElement, { appliedItems: ArrayItemsT }>(({ appliedItems }, ref) => {
  return (
    <div ref={ref} className="d-flex gap-xs align-items-center justify-content-center">
      {FILTER_BUTTON_LABEL}
      {appliedItems.length ? `: ${appliedItems?.[0]?.label}` : ''}
      {appliedItems?.length > 1 ? (
        <Badge size="compact" theme="blue">
          +{appliedItems.length - 1}
        </Badge>
      ) : null}
    </div>
  );
});

/**
 * Helper `Popover` component used by the `multi-select` filter button stories.
 */
export const MultiSelectPopover = ({
  initialItems,
  appliedItems,
  onApply,
  withSearch,
  buttonGroupShape,
}: {
  initialItems: ArrayItemsT;
  appliedItems: ArrayItemsT;
  onApply: (items: ArrayItemsT) => void;
  withSearch?: boolean;
  buttonGroupShape?: ButtonProps['buttonGroupShape'];
}) => {
  const [isPopoverOpened, setIsPopoverOpened] = React.useState(false);

  return (
    <StatefulPopover
      stateReducer={(_, nextState) => {
        setIsPopoverOpened(nextState?.isOpen);

        return nextState;
      }}
      showArrow={false}
      placement="bottomLeft"
      overrides={popoverOverrides.zeroMargin}
      inverted
      content={
        /* NOSONAR: S6478 component defition is outside of the parent component */ ({ close }) => (
          <PopoverContent
            initialItems={initialItems}
            appliedItems={appliedItems}
            onApply={onApply}
            withSearch={withSearch}
            close={close}
            size="mini"
          />
        )
      }
    >
      <Button
        buttonGroupShape={buttonGroupShape}
        theme="secondary"
        iconAfter={getChevron(isPopoverOpened)}
        isSelected={isPopoverOpened}
      >
        <ButtonLabel appliedItems={appliedItems} />
      </Button>
    </StatefulPopover>
  );
};
