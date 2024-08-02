import * as React from 'react';

import { StatefulMenu } from 'baseui/menu';
import { List } from '../';
import { ISmartProps, TItem } from '../types';
import { MIcon } from '../../Icon';
import { Feedback } from '../../Feedback';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Drupal/Information/List/CustomItems',
  component: List,
  argTypes: {
    exampleItems: {
      table: { category: 'Non-properties' },
      control: {
        type: 'select',
      },
      name: 'Examples',
      options: [
        'Basic list',
        'Disabled items',
        'Icons',
        'Some icons',
        'Checkboxes (works with multiselect property)',
        'Grouped',
        'Nested',
      ],
    },
    multiselect: { table: { category: 'Control' }, control: { type: 'boolean' } },
    disabled: { table: { disable: true }, control: { type: 'boolean' } },
    theme: { table: { disable: true }, control: { type: 'boolean' } },
    onItemSelect: { table: { disable: true }, control: { type: 'boolean' } },
    items: { table: { disable: true }, control: { type: 'boolean' } },
    renderAll: { table: { disable: true }, control: { type: 'boolean' } },
    styleListContainer: { table: { disable: true }, control: { type: 'boolean' } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `const getItemLabel = (item: TItem) => {
	const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

	return (
		<div className="d-flex justify-content-between align-items-center">
			<MIcon icon={item?.custom?.icon} size="large" title={item?.custom?.icon} />			
			<div className="d-flex flex-column flex-grow-1 ml-m">
				<div>{item.label}</div>
				<div><small>{item?.custom?.caption}</small></div>
			</div>
			{hasSubItems(item) && (
				<MIcon icon="navigate_next" size="small" title="navigate_next" />
			)}
		</div>
	);
};

const parentListStyle = {
	style: {
		width: '300px',
	},
};

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
	const listItemColor = $isHighlighted ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-primary)';

	return {
		color: listItemColor,
		marginLeft: '4px',
		marginRight: '4px',
		paddingTop: 'var(--epods--space-inset-xs)',
		paddingBottom: 'var(--epods--space-inset-xs)',
		lineHeight: 'var(--epods--line-height-p)',
		backgroundColor: $isHighlighted ? 'var(--epods--color-bg-active)' : 'none',
		borderRadius: '4px',
		border: 'var(--epods--list-item-transparent-border)',
		':hover': {
			border: 'var(--epods--list-item-hover-border)',
			backgroundColor: 'transparent',
		},
	};
};

const RenderChildComponents = ({ items: itemsParameter }: { items: any }) => (
	<StatefulMenu
		size="compact"
		items={itemsParameter}
		overrides={{
			List: parentListStyle,
			Option: {
				props: {
					getItemLabel,
					getChildMenu: (item: any) => {
						return item.subList ? <RenderChildComponents items={item.subList} /> : null;
					},
					overrides: {
						ListItem: {
							style: listItemStyle,
						},
					},
				},
			},
		}}
	/>
);

const overridesSample = {
	Option: {
		props: {
			getItemLabel,
			getChildMenu: (item: any) => {
				return item.subList ? <RenderChildComponents items={item.subList} /> : null;
			},
			overrides: {
				ListItem: {
					style: listItemStyle,
				},
			},
		},
	},
};

export const CustomLists = () => {

	const items = [
		{ label: 'Nested item One', custom: {caption: "Caption 001", icon: "home"} },
		{ label: 'Nested item Two', custom: {caption: "Caption 002", icon: "home"} },
		{ label: 'Nested item Three', custom: {caption: "Caption 003", icon: "home"}},
		{ label: 'Nested item Four', custom: {caption: "Caption 004", icon: "home"} },
	];

	return (
		<List
			onItemSelect={(item: any) => {
				console.log(item.item.label + ' ' + "selected");
			}}
			items={items}
			styleListContainer={{
				width: '300px',
				backgroundColor: 'var(--epods--color-bg)',
			}}
			overrides={overridesSample}
		/>
	);
};`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

const getItemLabel = (item: TItem) => {
  const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

  return (
    <div className="d-flex justify-content-between align-items-center">
      <MIcon icon={item?.custom?.icon} size="large" title={item?.custom?.icon} />
      <div className="d-flex flex-column flex-grow-1 ml-m">
        <div>{item.label}</div>
        <div>
          <small>{item?.custom?.caption}</small>
        </div>
      </div>
      {hasSubItems(item) && <MIcon icon="navigate_next" size="small" title="navigate_next" />}
    </div>
  );
};

const parentListStyle = {
  style: {
    width: '300px',
  },
};

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
  const listItemColor = $isHighlighted ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-primary)';

  return {
    color: listItemColor,
    marginLeft: '4px',
    marginRight: '4px',
    paddingTop: 'var(--epods--space-inset-xs)',
    paddingBottom: 'var(--epods--space-inset-xs)',
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: $isHighlighted ? 'var(--epods--color-bg-active)' : 'none',
    borderRadius: '4px',
    border: 'var(--epods--list-item-transparent-border)',
    ':hover': {
      border: 'var(--epods--list-item-hover-border)',
      backgroundColor: 'transparent',
    },
  };
};

const RenderChildComponents = ({ items: itemsParameter }: { items: any }) => (
  <StatefulMenu
    size="compact"
    items={itemsParameter}
    overrides={{
      List: parentListStyle,
      Option: {
        props: {
          getItemLabel,
          getChildMenu: (item: any) => {
            return item.subList ? <RenderChildComponents items={item.subList} /> : null;
          },
          overrides: {
            ListItem: {
              style: listItemStyle,
            },
          },
        },
      },
    }}
  />
);

const overridesSample = {
  Option: {
    props: {
      getItemLabel,
      getChildMenu: (item: any) => {
        return item.subList ? <RenderChildComponents items={item.subList} /> : null;
      },
      overrides: {
        ListItem: {
          style: listItemStyle,
        },
      },
    },
  },
};

export const CustomLists = () => {
  const items = [
    { label: 'Nested item One', custom: { caption: 'Caption 001', icon: 'home' } },
    { label: 'Nested item Two', custom: { caption: 'Caption 002', icon: 'home' } },
    { label: 'Nested item Three', custom: { caption: 'Caption 003', icon: 'home' } },
    { label: 'Nested item Four', custom: { caption: 'Caption 004', icon: 'home' } },
  ];

  return (
    <List
      onItemSelect={(item: any) => {
        console.log(`${item.item.label} selected`);
      }}
      items={items}
      styleListContainer={{
        width: '300px',
        backgroundColor: 'var(--epods--color-bg)',
      }}
      overrides={overridesSample}
    />
  );
};
