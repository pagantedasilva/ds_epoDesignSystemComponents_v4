import React from 'react';
import { DropdownButton } from '../../Dropdown-button';
import { Button } from '../../Button';

import { ButtonGroup } from '../../Button-group';
import { ArrayItemsT, ItemsT } from '../../Dropdown-button/types';
import { useDropdownItems } from './helpers/hooks/useDropdownItems';
import { SingleSelectPopover } from './helpers/components/SingleSelectPopover';
import { MultiSelectPopover } from './helpers/components/MultiSelectPopover';
import { FILTER_BUTTON_LABEL, getChevron } from './helpers/functions/utils';
import { listOverrides, popoverOverrides } from './helpers/styles/overrides';
import { Meta } from '@storybook/react';

export default {
  title: 'Basics/ButtonGroup/Patterns/FilterButton',
  component: ButtonGroup,
  parameters: {
    docs: {
      description: {
        component: `The **FilterButton** is a composite pattern assembled from atomic Design System components: **ButtonGroup**, **Popover**, **Button**, and **DropdownButton**.
          \nIts implementation can be found in: \`packages/lib-epods-react-components/src/Components/FilterButton/FilterButton.docs.stories.tsx\`.`,
      },
    },
  },
} as Meta;

const mockItems: ItemsT = Array.from({ length: 10 }).map((_, index) => ({ label: `Item ${index}`, id: index }));

export const SingleSelection = () => {
  const { items, resetItems, selectSingleItem, selectedItems } = useDropdownItems(mockItems);

  const [isDropdownOpened, setIsDropdownOpened] = React.useState(false);

  return (
    <div className="d-flex flex-column gap-s p-l">
      <ButtonGroup theme="secondary">
        <DropdownButton
          items={items}
          onItemSelect={({ item }) => selectSingleItem(item)}
          onOpenCallback={() => setIsDropdownOpened(true)}
          onClose={() => setIsDropdownOpened(false)}
          iconChevron={getChevron(isDropdownOpened)}
          popoverPlacement="bottomLeft"
          popoverOverrides={popoverOverrides.bodyWidth}
          popoverListOverrides={listOverrides(selectedItems[0])}
        >
          {FILTER_BUTTON_LABEL}
          {selectedItems.length ? `: ${selectedItems?.[0]?.label}` : ''}
        </DropdownButton>
        {!!selectedItems.length && <Button hideLabel iconBefore="close" onClick={resetItems} />}
      </ButtonGroup>
    </div>
  );
};

SingleSelection.storyName = 'Single-Select';

export const SingleSelectionWithInput = () => {
  const [inputValue, setInputValue] = React.useState('');

  return (
    <div className="d-flex flex-column gap-s p-l">
      <ButtonGroup theme="secondary">
        <SingleSelectPopover inputValue={inputValue} setInputValue={setInputValue} />
        {!!inputValue && <Button hideLabel iconBefore="close" onClick={() => setInputValue('')} />}
      </ButtonGroup>
    </div>
  );
};

SingleSelectionWithInput.storyName = 'Single-Value Input';

export const MultiSelection = () => {
  const [appliedItems, setAppliedItems] = React.useState<ArrayItemsT>([]);

  return (
    <div className="d-flex flex-column gap-s p-l">
      <ButtonGroup theme="secondary">
        <MultiSelectPopover initialItems={mockItems} appliedItems={appliedItems} onApply={setAppliedItems} />
        {!!appliedItems.length && <Button hideLabel iconBefore="close" onClick={() => setAppliedItems([])} />}
      </ButtonGroup>
    </div>
  );
};

MultiSelection.storyName = 'Multi-Select';

export const MultiSelectionWithSearch = () => {
  const [appliedItems, setAppliedItems] = React.useState<ArrayItemsT>([]);

  return (
    <div className="d-flex flex-column gap-s p-l">
      <ButtonGroup theme="secondary">
        <MultiSelectPopover withSearch initialItems={mockItems} appliedItems={appliedItems} onApply={setAppliedItems} />
        {!!appliedItems.length && <Button hideLabel iconBefore="close" onClick={() => setAppliedItems([])} />}
      </ButtonGroup>
    </div>
  );
};

MultiSelectionWithSearch.storyName = 'Multi-Select with Search';
