// Common utilities, styles and jsx used in Floating UI pattern stories

import React, { ReactNode } from 'react';
import { useStyletron, StyleObject } from 'styletron-react';
import { Slider } from '../../../Slider';
import { Button } from '../../../Button';
import { IMenuItem } from '../../types';
import { MIcon } from '../../../Icon';

export const cardClass: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  width: '250px',
  border: '1px solid grey',
  borderRadius: '6px',
  gap: '8px',
  padding: '8px',
};

export const containerStyles: StyleObject = {
  maxWidth: '280px',
  height: '180px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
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

export const generateMultiLabelItems = (
  props: { firstLabel: string | ReactNode; secondLabel: string | ReactNode; icon?: string | ReactNode }[]
): IMenuItem[] =>
  props.map(({ firstLabel, secondLabel, icon = 'format_underlined' }) => ({
    label: {
      items: [
        {
          icon: <MIcon icon={icon} />,
          label: firstLabel,
          itemStylesOverrides: {
            itemWrapperStyles: {
              display: 'flex',
              alignItems: 'center',
              flexGrow: 1,
            },
            menuItemRootStyles: {
              width: '100%',
            },
          },
        },
        {
          separator: {
            enabled: true,
            orientation: 'vertical',
          },
        },
        {
          label: secondLabel,
          displayNestedIcon: false,
          subList: [
            {
              label: 'First item',
            },
            {
              label: 'Second item',
            },
          ],
          itemStylesOverrides: {
            itemWrapperStyles: {
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
            },
            menuItemRootStyles: {
              paddingBottom: 0,
            },
          },
        },
      ],
      wrapperStyles: {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        gap: 'var(--epods--space-inset-xs2)',
      },
    },
  }));

export const generateNestedList = (depth, numItems, contentGenerator): IMenuItem[] => {
  const generateItem = (level) => {
    if (level > depth) return [];

    return Array.from({ length: numItems }, (_, index) => {
      const content = contentGenerator(level, index);
      let sublist: any = undefined;
      if (index % 2 === 0 && level < depth) {
        sublist = generateItem(level + 1);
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

export const generateTagDrawerItems = (inputItem): IMenuItem[] => [
  {
    label: `Add document`,
    id: 'AddDocument',
    icon: 'add',
    disabled: false,
  },
  {
    label: `Remove from drawer`,
    id: 'RemoveFromDrawer',
    icon: 'remove_circle_outline',
    disabled: true,
  },
  {
    label: `Open list of documents`,
    id: 'OpenListOfDocuments',
    icon: 'close_panel',
  },
  { separator: { enabled: true, orientation: 'horizontal' } },

  { label: 'Show as results', id: 'ShowAsResult' },
  { label: 'Open in W view', id: 'OpenInWView' },
  {
    label: 'Combi',
    id: 'Combi',
    subList: [
      { label: 'Combi (Doc.)', id: 'COMBI_DOCUMENT' },
      { label: 'Combi (Family)', id: 'COMBI_FAMILY' },
      { label: 'Combi (Ex.Fam.)', id: 'COMBI_EXTENDED_FAMILY' },
    ],
  },
  { separator: { enabled: true, orientation: 'horizontal' } },

  { label: 'Import X-File', id: 'ImportXFile' },
  { label: 'Export as X-File', id: 'ExportAsXFile' },
  { separator: { enabled: true, orientation: 'horizontal' } },

  {
    label: 'Edit drawer label',
    id: 'EditDrawerLabel',
    subList: [
      { label: 'Prev item', id: 'COMBI_DOCUMENTA' },
      {
        label: inputItem,
        id: 'EditDrawerLabelSubMenu',
      },
      { label: 'Next item', id: 'COMBI_EXTENDED_FAMILYA' },
    ],
  },
  { label: 'Empty drawer', id: 'EmptyDrawer' },
  { label: 'Remove drawer', id: 'RemoveDrawer' },
  { separator: { enabled: true, orientation: 'horizontal' } },
  {
    label: 'Edit tag',
    id: 'EditTag',
    subList: [
      {
        label: inputItem,
        id: 'EditTagSubMenu',
      },
    ],
  },
];

export const DecorativeDrawer = (props) => {
  const { children } = props;
  const [css] = useStyletron();

  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid grey;',
        borderRadius: '6px',
        gap: '2px',
        padding: '2px',
        width: 'fit-content',
      })}
    >
      <Button iconBefore="tag" size="default" aria-label="Edit" theme="tertiary-phantom" />
      <div>Tag drawer name</div>
      <Button iconBefore="add" size="default" aria-label="Edit" theme="tertiary-phantom" />
      <Button iconBefore="open_panel" size="default" aria-label="Edit" theme="tertiary-phantom" />
      <>{children}</>
    </div>
  );
};
