// Common utilities, styles and jsx used in Floating UI pattern stories

import React from 'react';
import { useStyletron, StyleObject } from 'styletron-react';
import { Slider } from '../../../Slider';

export const cardClass: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  width: '250px',
  border: '1px solid grey',
  borderRadius: '6px',
  gap: '8px',
  padding: '8px',
};

export const SliderControls = ({ itemsPerLevel, setItemsPerLevel, numberOfItems, setNumberOfItems }) => {
  const [css] = useStyletron();

  const sliderCard = css({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '8px',
    width: '350px',
    border: '1px solid grey;',
    borderRadius: '6px',
  });

  return (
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
  );
};

export const generateNestedList = (depth, numItems, contentGenerator) => {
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

export const exampleContentGenerator = (level, index) => {
  const icons = ['folder', 'description', undefined];
  const randomIcon = icons[Math.floor(Math.random() * icons.length)];

  return {
    icon: randomIcon,
    label: <div>{`Level ${level} Item ${index + 1} div`}</div>,
  };
};