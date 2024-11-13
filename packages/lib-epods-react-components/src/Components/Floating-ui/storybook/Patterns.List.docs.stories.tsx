import React from 'react';
import { FloatingListMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { generateNestedList, exampleContentGenerator, SliderControls, cardClass } from './utils/StorybookUtils';

export default {
  title: 'Experimental/FloatingUI/Patterns',
  component: FloatingListMenu,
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

export const ListMenu = () => {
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

      <div
        className={css({
          // maxHeight: "500px",
          // overflowY: "scroll",
          ...cardClass,
        })}
      >
        <h3>Floating list menu</h3>

        <FloatingListMenu
          items={items}
          onClick={(selectedItem) => {
            alert('element Clicked');
            console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
          }}
          // overrides={{
          //   useFloatingOverrides: { placement: 'right-start' },
          //   useClickOverrides: {
          //     toggle: false,
          //     ignoreMouse: true
          //   },
          //   useHoverOverrides: { enabled: true }
          // }}
        />
      </div>
    </div>
  );
};
