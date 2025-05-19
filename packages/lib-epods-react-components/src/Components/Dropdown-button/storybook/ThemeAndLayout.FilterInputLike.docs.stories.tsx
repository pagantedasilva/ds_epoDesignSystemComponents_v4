import React from 'react';

import { DropdownButton } from '..';
import { useStyletron } from '../../../Themes';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { MIcon } from '../../Icon';

export default {
  title: 'Basics/DropdownButton/Theme and layout/Filter Input Like',
  component: DropdownButton,
  argTypes: {},
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const FilterInputLike = () => {
  const [items, setItems] = React.useState(4);

  const selectedText = items === 1 ? 'item' : 'items' +  ' selected';
  
  const childRef: any = React.useRef<HTMLDivElement>();
  const [css] = useStyletron();

  const handleUpdateItems = (count: number) => {
    console.log('items count: ', count);
    setItems(count);
  };

  return (
    <div className={css({ width: '300px' })}>
      <DropdownButton
        className="w-100"
        buttonClassName="w-100 justify-content-between"
        icon={false}
        theme="input"
        nestedComponent={
          <div className="p-s">
            <DialogLogicBody
              updateItemsCount={(data: number) => {
                handleUpdateItems(data);
              }}
              handleClose={() => childRef?.current?.setClose()}
            />
          </div>
        }
      >
        <div className="d-flex align-items-center justify-content-between w-100">
          <div className="d-flex align-items-center">
            <MIcon icon="filter_funnel" size="small" aria-hidden="true" />
            <span className="sr-only">Filters</span>
            <span className="mx-s">Selected values</span>
          </div>
          <Badge theme="grey" className="ml-xs">
            {items}
            <span className="sr-only">{selectedText}</span>
          </Badge>
        </div>
      </DropdownButton>
    </div>
  );
};
