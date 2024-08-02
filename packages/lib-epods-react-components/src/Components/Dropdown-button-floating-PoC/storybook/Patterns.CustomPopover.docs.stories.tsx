import React from 'react';

import { DropdownButton } from '../../Dropdown-button';
import { FloatingDropdownMenu } from '../Components/FloatingDropdownMenu';
import { useStyletron } from 'styletron-react';
import { Slider, SliderProps } from '../../Slider';
import { Button } from '../../Button';

export default {
  title: 'Experimental/DropdownButton_Floating_PoC/Patterns/DropdownButton Floating PoC',
  component: FloatingDropdownMenu,
  argTypes: {
    theme: { table: { category: 'Theme and layout' } },
    styleListContainer: { table: { category: 'Theme and layout' } },
    icon: { table: { category: 'Theme and layout' } },
    popoverPlacement: { table: { category: 'Theme and layout' } },
    items: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    multiselect: { table: { category: 'Content' } },
    disabled: { table: { category: 'Theme and layout' } },
    onItemSelect: { table: { category: 'Events' }, action: 'onItemSelect' },
  },
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const CustomListOptions = () => {
  const [css] = useStyletron();

  const cardClass = css({
    display: 'flex',
    flexDirection: 'column',
    width: '250px',
    border: '1px solid grey;',
    borderRadius: '6px',
    gap: '8px',
    padding: '8px',
  });

  const sliderCard = css({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '8px',
    width: '350px',
    border: '1px solid grey;',
    borderRadius: '6px',
  });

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
      <div
        className={css({
          display: 'flex',
          gap: '8px',
        })}
      >
        <div className={sliderCard}>
          <p>Number of levels</p>
          <Slider
            value={itemsPerLevel}
            onChange={({ value }) => value && setItemsPerLevel(value)}
            onFinalChange={({ value }) => setItemsPerLevel(value)}
            max={6}
            min={1}
          />
        </div>

        <div className={sliderCard}>
          <p>Items per level</p>
          <Slider
            value={numberOfItems}
            onChange={({ value }) => value && setNumberOfItems(value)}
            onFinalChange={({ value }) => setNumberOfItems(value)}
            max={40}
            min={5}
          />
        </div>
      </div>

      <div
        className={css({
          display: 'flex',
          gap: '8px',
        })}
      >
        <div className={cardClass}>
          <h3>OLD dropdown</h3>
          <DropdownButton
            aria-label="edit"
            icon="mode_edit"
            onItemSelect={(item: any) => {
              console.log(`${item.item.label} selected`);
            }}
            items={items as any}
            styleListContainer={{
              width: '300px',
            }}
            // overrides={overridesSample}
          />
        </div>

        <div className={cardClass}>
          <h3>NEW dropdown</h3>
          <FloatingDropdownMenu
            items={items}
            buttonComponent={
              <Button iconBefore="mode_edit" iconAfter="keyboard_arrow_down" size="default" aria-label="Edit" />
            }
            onClick={(selectedItem: any) => {
              alert('element Clicked');
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
          />
        </div>
      </div>
      <div
        className={css({
          display: 'flex',
          flexDirection: 'column',
          width: '850px',
          border: '1px solid grey;',
          borderRadius: '6px',
          gap: '8px',
          padding: '8px',
          zIndex: '1',
          background: 'lightgrey',
        })}
      >
        <h3>Z index 1</h3>
        <p></p>
        {/* <div className={css({
					zIndex: "1",
					width: "1000px"
				})}> */}

        {/* </div> */}
      </div>
    </div>
  );
};

const generateNestedList = (depth, numItems, contentGenerator) => {
  const generateItem = (level) => {
    if (level > depth) return null;

    return Array.from({ length: numItems }, (_, index) => {
      const content = contentGenerator(level, index);
      let sublist: any = undefined;
      if (index % 2 === 0 && level < depth) {
        sublist = generateItem(level + 1);
      } else {
        sublist = undefined;
      }
      return {
        icon: content.icon,
        label: content.label,
        subList: sublist,
      };
    });
  };

  return generateItem(1);
};

const exampleContentGenerator = (level, index) => {
  const icons = ['folder', 'description', undefined];
  const randomIcon = icons[Math.floor(Math.random() * icons.length)];

  return {
    icon: randomIcon,
    label: <div>{`Level ${level} Item ${index + 1} div`}</div>,
  };
};
