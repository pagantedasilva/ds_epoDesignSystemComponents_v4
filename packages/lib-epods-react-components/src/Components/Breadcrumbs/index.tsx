import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { Link } from '../Link';
import { StatefulPopover } from '../Popover';
import { Tooltip } from '../Tooltip';
import { breadcrumbsHomeIconStyle, breadcrumbsLastItemStyle } from './styles';
import { ISmartProps, IItems } from './types';
import { View } from './view';

export type BreadcrumbsProps = Omit<ISmartProps, 'css'>;
type ItemExtended = IItems & { ellipsisPopover?: boolean; iconBefore?: string };

export const Breadcrumbs = React.forwardRef((props: BreadcrumbsProps, ref: any) => {
  const { items: initialJsonItems, children = [], uncollapsedItems = 2, __internal, ...rest } = props;

  const [displayedItems, updateDisplayedItems] = useState<ItemExtended[]>([]);
  const [css] = useStyletron();

  const onClickExpand = () => {
    if (items) {
      updateDisplayedItems(items);
    }
    return false; // prevent href
  };

  const items: IItems[] = React.useMemo(() => {
    if (initialJsonItems) {
      return initialJsonItems;
    }
    return React.Children.map(children, ({ props = {} }: any) => {
      return {
        ...props,
        label: props.children,
      };
    });
  }, [children]);

  const getItemsSlice = (startIndex: number, endIndex: number, items: IItems[]): IItems[] => {
    return items?.slice(startIndex, endIndex) || [];
  };

  const itemsBeforeEllipsis: IItems[] = React.useMemo(() => {
    const endIndex = uncollapsedItems > (items?.length || 0) / 2 ? (items?.length - 1) / 2 : uncollapsedItems;
    return getItemsSlice(0, endIndex, items);
  }, [items, uncollapsedItems]);

  const itemsAfterEllipsis: IItems[] = React.useMemo(() => {
    const startIndex =
      uncollapsedItems > (items?.length || 0) / 2 ? (items?.length - 1) / 2 : items.length - uncollapsedItems;
    return getItemsSlice(startIndex, items.length, items);
  }, [items, uncollapsedItems]);

  useEffect(() => {
    let newItems: any = [];
    if (props.collapsePopover) {
      newItems = props.collapse ? [...itemsBeforeEllipsis, { ellipsisPopover: true }, ...itemsAfterEllipsis] : items;
    } else {
      newItems = props.collapse ? [...itemsBeforeEllipsis, { ellipsis: true }, ...itemsAfterEllipsis] : items;
    }

    updateDisplayedItems(newItems);
  }, [props.collapse, items, itemsBeforeEllipsis, itemsAfterEllipsis, props.collapsePopover]);

  return (
    <View {...rest} ref={ref}>
      {displayedItems?.map((item: ItemExtended, index: number) => {
        const { home, ...itemRest } = item;
        const key = `${item.label}_${index}`;

        if (item.ellipsis) {
          return (
            <Link key={key} role="button" onClick={onClickExpand}>
              ...
            </Link>
          );
        }
        if (item.ellipsisPopover) {
          return (
            <StatefulPopover
              key={key}
              content={<Breadcrumbs items={initialJsonItems}></Breadcrumbs>}
              placement="bottomLeft"
              inverted
            >
              <Button
                aria-label="Expand breadcrumb"
                theme="tertiary-phantom"
                iconBefore="more_horiz"
                size="compact"
                data-testid="epo-breadcrumb-collapsebtn"
              />
            </StatefulPopover>
          );
        }
        if (item.home || item.iconBefore === 'home') {
          return (
            <Tooltip content={'Homepage'} placement="bottomLeft" key={key}>
              <Link
                {...itemRest}
                key={key}
                iconBefore={'home'}
                className={css(breadcrumbsHomeIconStyle)}
                size="16px"
                iconStyles={{
                  color: 'var(--epods--breadcrumbs-icon-color) !important',
                  ':hover': {
                    color: 'var(--epods--breadcrumbs-icon-color-hover) !important',
                  },
                }}
                aria-label="Homepage"
                data-testid="epo-breadcrumbs-home"
              />
            </Tooltip>
          );
        }
        if (displayedItems && index === displayedItems.length - 1) {
          return (
            <span key={key} className={css(breadcrumbsLastItemStyle)}>
              {item.label}
            </span>
          );
        }
        if (__internal?.CorporateView) {
          const CorporateView = __internal.CorporateView;
          return React.createElement(CorporateView, { key, item });
        }
        if (item.href) {
          return (
            <Link key={key} iconBefore={item.icon} {...item}>
              {item.label}
            </Link>
          );
        }
        return (
          <Link key={key} href="#">
            {item.label}
          </Link>
        );
      })}
    </View>
  );
});
