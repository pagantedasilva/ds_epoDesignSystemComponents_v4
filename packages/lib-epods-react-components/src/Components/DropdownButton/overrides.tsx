import React from "react";
import { ListItemStyle } from "./styles";
import { useStyletron } from "../../Themes";
import { DocCheckbox as Checkbox } from "../Checkbox/storybook/CheckboxDoc";
import { StatefulMenu } from "baseui/menu";
import { IDummyProps, TItem } from "./types";
import { MIcon } from "../Icon";

const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0

export const RenderBasicItemsList = (item: TItem) => {
  const [css] = useStyletron();

  return <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <MIcon
        icon={item.icon}
        size="var(--epods--icon-size-small)"
        color="var(--epods--color-grey-900)"
        title={item.icon}
        className={css({ paddingRight: 'var(--epods--space-inset-s)' })} />
      {item.label}
    </div>
    {hasSubItems(item) && <MIcon
      icon="chevron_right"
      size="var(--epods--icon-size-small)"
      title="chevron_right" />}
  </div>
}

export const RenderCheckboxItemsList = (item: TItem) => {
  return <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <Checkbox
      aria-label="Dropdown checkbox label"
      name="test-name"
      checked={item.checked}
    >
      {item.label}
    </Checkbox>
  </div>
}

const RenderChildComponents = ({items: itemsParameter}:{items: any}) =>
  <StatefulMenu
    size="compact"
    items={itemsParameter}
    overrides={{
      List: {
        style: {
          width: '300px'
        }
      },
      Option: {
        props: {
          getItemLabel: (item: any) => {
            return <RenderBasicItemsList {...item} />;
          },
          getChildMenu: (item: any) => {
            return item.subList ? <RenderChildComponents items={item.subList} /> : null;
          },
          overrides: {
            ListItem: {
              style: ListItemStyle
            },
          }
        }
      }
    }}
  />

  export const overrides = (props: IDummyProps, ref: any) => {
  const {
    styleListContainer = {},
  } = props;

  return {
    List: {
      style: {
      ...styleListContainer
      },
      props: {
        'data-epo': 'epo-list',
        // ref,
      }
    },
    Option: {
      props: {
        getItemLabel: (item: any) => {
          return props.multiselect ?
            <RenderCheckboxItemsList {...item} /> :
            <RenderBasicItemsList {...item} />;
        },
        getChildMenu: (item: any) => {
          return item.subList ? <RenderChildComponents items={item.subList} /> : null;
        },
        overrides: {
          ListItem: {
            style: ListItemStyle,
          },
        }
      },
    }
  }
};