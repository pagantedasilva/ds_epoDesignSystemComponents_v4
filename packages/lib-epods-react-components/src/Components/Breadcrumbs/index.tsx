import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../Themes';
import { Button } from '../Button';
import { Link } from '../Link';
import { StatefulPopover } from '../Popover';
import { Tooltip } from '../Tooltip';
import { breadcrumbsHomeIconStyle, breadcrumbsLastItemStyle, breadcrumbsLink } from './styles';
import { IItems as _items, ISmartProps } from './types';
import { View } from './view';

export type IItems = _items;
export type BreadcrumbsProps = Omit<ISmartProps, 'css'>;

export const Breadcrumbs = React.forwardRef((props: BreadcrumbsProps, ref: any) => {
  const { items: initialJsonItems, children = [], uncollapsedItems = 2, truncate, ...rest } = props;

  const [displayedItems, updateDisplayedItems] = useState<any>([]);
  const [css]: any = useStyletron();

  const maxLength: number = 25; // We must TRUNCATE using JS because we only want the tooltips to be shown if truncate AND item.label.length>maxWidth

  const onClickExpand = () => {
    if (items) {
      updateDisplayedItems(items);
    }
    return false; // prevent href
  };

  const items =
    initialJsonItems ||
    React.useMemo(() => {
      return React.Children.map(children, ({ props = {} }: any) => {
        return {
          ...props,
          label: props.children,
        };
      });
    }, [children]);

  const itemsBeforeEllipsis: IItems[] = React.useMemo(() => {
    return uncollapsedItems > (items?.length || 0) / 2
      ? items?.slice(0, (items?.length - 1) / 2) || []
      : items?.slice(0, uncollapsedItems) || [];
  }, [items, uncollapsedItems]);

  const itemsAfterEllipsis: IItems[] = React.useMemo(() => {
    return uncollapsedItems > (items?.length || 0) / 2
      ? items?.slice((items?.length - 1) / 2) || []
      : items?.slice(items.length - uncollapsedItems) || [];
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
      {displayedItems?.map((item: any, index: number) => {
        const { home, ...itemRest } = item;
        const key = `${item.label}_${index}`;

        if (item.ellipsis) {
          return (
            <Link
              key={key}
              type="button"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onClickExpand();
              }}
              className={css(breadcrumbsLink)}
            >
              ...
            </Link>
          );
        }
        if (item.ellipsisPopover) {
          return (
            <StatefulPopover
              content={<Breadcrumbs items={initialJsonItems}></Breadcrumbs>}
              placement="bottomLeft"
              inverted
            >
              <Button
                aria-label="Expand breadcrumb"
                key={key}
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
            <Tooltip content="Homepage" placement="bottomLeft" key={key}>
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

        if (item.href) {
          const linkElement = (
            <Link key={key} iconBefore={item.icon} {...item} className={css(breadcrumbsLink)}>
              {truncate ? item.label.substr(0, maxLength) : item.label}
              {truncate && item.label.length > maxLength ? '...' : ''}
            </Link>
          );

          return truncate && item.label.length > maxLength ? (
            <Tooltip content={item.label} placement="top">
              {linkElement}
            </Tooltip>
          ) : (
            linkElement
          );
        }

        const linkElementWithoutHref = (
          <Link key={key} className={css(breadcrumbsLink)}>
            {truncate ? item.label.substr(0, maxLength) : item.label}
            {truncate && item.label.length > maxLength ? '...' : ''}
          </Link>
        );

        return truncate && item.label.length > maxLength ? (
          <Tooltip content={item.label} placement="top">
            {linkElementWithoutHref}
          </Tooltip>
        ) : (
          linkElementWithoutHref
        );
      })}
    </View>
  );
});
