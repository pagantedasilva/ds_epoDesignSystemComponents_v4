import React from 'react';
import { FloatingDropdownMenu } from '../Components/FloatingDropdownMenu';
import { useStyletron } from 'styletron-react';
import { Button } from '../../Button';
import { generateNestedList, exampleContentGenerator, SliderControls, cardClass } from './utils/StorybookUtils';

export default {
  title: 'Experimental/DropdownButton_Floating_PoC/Patterns/Floating DropdownButton',
  component: FloatingDropdownMenu,
  argTypes: {
    items: { table: { category: 'Content' } },
    buttonComponent: { table: { category: 'Content' } },
    onClick: { table: { category: 'Events' }, action: 'onClick' },
  },
  parameters: {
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

export const CustomListOptions = () => {
  const [css] = useStyletron();

  const [itemsPerLevel, setItemsPerLevel] = React.useState([3]);
  const [numberOfItems, setNumberOfItems] = React.useState([10]);

  const items = generateNestedList(itemsPerLevel, numberOfItems, exampleContentGenerator);

  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      })}
    >
      {/* Slider controls, for demostration purposes and stress testing */}
      <SliderControls
        itemsPerLevel={itemsPerLevel}
        setItemsPerLevel={setItemsPerLevel}
        numberOfItems={numberOfItems}
        setNumberOfItems={setNumberOfItems}
      />

      <div className={css(cardClass)}>
        <h3>Floating dropdown</h3>

        <FloatingDropdownMenu
          items={items}
          buttonComponent={
            <Button iconBefore="mode_edit" iconAfter="keyboard_arrow_down" size="default" aria-label="Edit" />
          }
          onClick={(selectedItem) => {
            alert('element Clicked');
            console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
          }}
        />
      </div>
    </div>
  );
};
