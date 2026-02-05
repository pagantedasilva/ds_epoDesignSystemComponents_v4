import React, { Ref, useEffect, useRef, useState } from 'react';
import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { Link } from '../Link';
import { StatefulPopover } from '../Popover';
import { Tooltip } from '../Tooltip';
import { breadcrumbsHomeIconStyle, breadcrumbsLastItemStyle, BreadcrumbsStylesListItem } from './styles';
import { ISmartProps, IItems } from './types';
import { View } from './view';
import { List } from '../List';
import { paddingSize } from '../../Utilities/utils/Theming';
import { collapsedBreadcrumbsItems, handleListItemKeyDown, handleMenuKeyDown, onClickExpand } from './utils';

export type BreadcrumbsProps = Omit<ISmartProps, 'css'>;
type ItemExtended = IItems & { ellipsisPopover?: boolean; iconBefore?: string };
type BreadcrumbChildProps = IItems & { children?: React.ReactNode };

export const Breadcrumbs = React.forwardRef((props: BreadcrumbsProps, ref: any) => {
  const {
    items: initialJsonItems,
    children = [],
    uncollapsedItems = 2,
    __internal,
    collapsePopover,
    onNavigate,
    ...rest
  } = props;

  const firstCollapsedBreadcrumbRef = useRef<HTMLElement | null>(null); // used to move focus when collapsible breadcrumbs are expanded
  const shouldFocusRef = useRef(false);

  const [displayedItems, updateDisplayedItems] = useState<ItemExtended[]>([]);
  const [css] = useStyletron();

  const items: ItemExtended[] = React.useMemo(() => {
    return (
      initialJsonItems ||
      React.Children.toArray(children)
        .filter((node): node is React.ReactElement<BreadcrumbChildProps> =>
          React.isValidElement<BreadcrumbChildProps>(node)
        )
        .map((el: React.ReactElement<BreadcrumbChildProps>) => {
          const { children: label, ...rest } = el.props;
          return { ...rest, label };
        })
    );
  }, [children, initialJsonItems]);

  const total = items?.length ?? 0;
  const uncollapsedCount = Math.max(0, uncollapsedItems + 1);
  const shouldCollapse = !!props.collapse && total > 2 * uncollapsedCount;

  const bcItems = React.useMemo(
    () => collapsedBreadcrumbsItems(items, shouldCollapse, total, uncollapsedCount),
    [items, shouldCollapse, total, uncollapsedCount]
  );
  const { beforeEllipsis, afterEllipsis, collapsedItems } = bcItems;

  const generateItemsToDisplay = (): ItemExtended[] => {
    if (!shouldCollapse) {
      return items;
    }

    return collapsePopover
      ? [...beforeEllipsis, { ellipsisPopover: true }, ...afterEllipsis]
      : [...beforeEllipsis, { ellipsis: true }, ...afterEllipsis];
  };

  useEffect(() => {
    const newItems: ItemExtended[] = generateItemsToDisplay();
    updateDisplayedItems(newItems);
  }, [shouldCollapse, items, beforeEllipsis, afterEllipsis, collapsePopover]);

  useEffect(() => {
    if (shouldFocusRef.current && firstCollapsedBreadcrumbRef.current) {
      firstCollapsedBreadcrumbRef.current?.focus();
    }
  }, [displayedItems]);

  const customNavigationHandler = (e: React.SyntheticEvent, item: IItems) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item);
    }
  };

  return (
    <View {...rest} ref={ref}>
      {displayedItems?.map((item: ItemExtended & { ref?: Ref<HTMLElement | undefined> }, index: number) => {
        const { home, ref, ...itemRest } = item;
        const key = `${item.label ?? 'sep'}_${index}`;

        if (item.ellipsis) {
          return (
            <Link
              key={key}
              role="button"
              root-tabindex={0}
              onClick={() =>
                onClickExpand(
                  shouldFocusRef,
                  items,
                  uncollapsedItems,
                  firstCollapsedBreadcrumbRef,
                  updateDisplayedItems
                )
              }
              onKeyDown={(e) => {
                if (e.code === 'Enter' || e.code === 'Space') {
                  onClickExpand(
                    shouldFocusRef,
                    items,
                    uncollapsedItems,
                    firstCollapsedBreadcrumbRef,
                    updateDisplayedItems
                  );
                }
              }}
              aria-label="Show hidden breadcrumb items"
              style={BreadcrumbsStylesListItem}
            >
              ...
            </Link>
          );
        }

        if (item.ellipsisPopover) {
          return (
            <StatefulPopover
              key={key}
              accessibilityType="menu"
              autoFocus
              focusLock
              returnFocus
              content={({ close }) => {
                return (
                  <div role="menu" onKeyDown={(e) => handleMenuKeyDown(e, close)}>
                    <List
                      items={collapsedItems.map((item, i) => {
                        return { id: `${item.label ?? 'sep'}_${i}`, ...item };
                      })}
                      onItemSelect={(e) => handleListItemKeyDown(e, onNavigate)}
                      overrides={{
                        List: {
                          props: {
                            onKeyDownCapture: (e: React.KeyboardEvent) => {
                              if (e.code === 'Space' || e.key === ' ') {
                                e.stopPropagation();
                              }
                            },
                          },
                        },
                      }}
                    />
                  </div>
                );
              }}
              placement="bottomLeft"
              inverted
              overrides={{
                Inner: {
                  style: () => {
                    paddingSize('0', '0', '0', '0');
                  },
                },
              }}
            >
              <Button
                aria-label="Show hidden breadcrumb items"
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
                style={BreadcrumbsStylesListItem}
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
            <Link
              key={key}
              iconBefore={item.icon}
              root-ref={ref}
              {...itemRest}
              onClick={(e) => {
                customNavigationHandler(e, item);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  customNavigationHandler(e, item);
                }
              }}
            >
              {item.label}
            </Link>
          );
        }

        return (
          <Link
            key={key}
            href="#"
            onClick={(e) => {
              customNavigationHandler(e, item);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                customNavigationHandler(e, item);
              }
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </View>
  );
});
