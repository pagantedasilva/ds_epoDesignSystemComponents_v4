import React from 'react';
import { FloatingDropdownMenu, FloatingContextMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { Button } from '../../Button';
import { useContextMenu } from '../../Contextmenu-next';
import { generateNestedList, exampleContentGenerator, SliderControls, cardClass } from './utils/StorybookUtils';

export default {
  title: 'Experimental/FloatingUI/Patterns',
  component: FloatingContextMenu,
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

export const ContextMenu = () => {
  const [css] = useStyletron();

  const [itemsPerLevel, setItemsPerLevel] = React.useState([3]);
  const [numberOfItems, setNumberOfItems] = React.useState([10]);

  const items = generateNestedList(itemsPerLevel, numberOfItems, exampleContentGenerator);

  // Important: Floating ContextMenu requires the DS useContextMenu hook or a custom solution
  const { menuProps, onContextMenu, closeContextMenu } = useContextMenu()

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

      <div
        className={css(cardClass)}
        onContextMenu={onContextMenu}
      >
        <h3>Floating context menu</h3>

        <p>Right click to show context menu</p>

        <FloatingContextMenu
          items={items}
          onClick={(selectedItem) => {
            alert('element Clicked');
            console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
          }}
          menuProps={menuProps}
          closeContextMenu={closeContextMenu}
          overrides={
            { ulStylesOverrides: { maxHeight: "300px" } }
          }
        />
      </div>
    </div>
  );
};
