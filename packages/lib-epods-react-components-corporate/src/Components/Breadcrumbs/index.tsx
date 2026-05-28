import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Breadcrumbs as BaseBreadcrumbs } from '@epo/epods-react-components/lib/Components/Breadcrumbs';
import { Truncated } from '../ExpandingSectionPanel/utils';
import { useStyletron } from 'styletron-react';
import { Link } from '../Link';
import { LINK_ICON } from '../Link/types';
import { BreadcrumbsProps } from './types';
import { overrides } from './overrides';
import { calculateExistingLastCrumbMaxWidth, createBreadcrumbObserver, truncateLastCrumb } from './utils';
import { mergeOverrides } from 'baseui';
import useScreenSize from '@epo/epods-react-components/lib/Utilities/hooks/useScreenSize';
import { Tooltip } from '../Tooltip';

export const Breadcrumbs = React.forwardRef(
  (props: Omit<BreadcrumbsProps, 'collapsePopover' | 'truncate'>, ref: any) => {
    const { overrides: customOverrides, items, collapse = false, ...rest } = props;
    const [lastCrumbMaxWidth, setLastCrumbMaxWidth] = useState<{
      maxWidth: number;
      containerWidth: number;
      itemsLength: number;
      windowWidth: number;
    } | null>(null);
    const originalLabel = items?.[items.length - 1]?.label;
    const [lastItemLabel, setLastItemLabel] = useState<string | undefined | React.ReactNode>(null);
    const rootRef = useRef(ref || null);
    const viewportWidth = useScreenSize().width;

    const itemsForBase = React.useMemo(() => {
      if (!items?.length || lastItemLabel === undefined || typeof originalLabel !== 'string') {
        return items;
      }
      const last = items.at(-1);
      const labelToRender = lastItemLabel ?? '';
      return [
        ...items.slice(0, -1),
        {
          ...last,
          label:
            originalLabel === lastItemLabel ? (
              originalLabel
            ) : (
              <Tooltip content={originalLabel}>
                <span>{labelToRender}</span>
              </Tooltip>
            ),
        },
      ];
    }, [items, lastItemLabel, viewportWidth]);

    useLayoutEffect(() => {
      if (viewportWidth < 768) {
        setLastItemLabel(originalLabel as string);
        return;
      }

      const list = rootRef.current?.querySelector('ol');
      if (!list) return;
      const breadcrumbsContainer = list.parentElement.clientWidth;
      const existingItems = list.querySelectorAll('li');

      // if items are already rendered, calculate the max width for the last crumb
      // based on the existing items and container width
      const maxW = calculateExistingLastCrumbMaxWidth(existingItems, breadcrumbsContainer);
      if (maxW !== null && maxW !== undefined) {
        const windowWidth = window.innerWidth;
        setLastCrumbMaxWidth((prev) => {
          if (prev?.windowWidth === windowWidth && prev.itemsLength === items?.length) {
            if (maxW >= prev.maxWidth) {
              return prev; // returns exact same object reference to avoid unnecessary re-render
            }
          }
          // otherwise, accept the new measurement
          return {
            maxWidth: maxW,
            containerWidth: breadcrumbsContainer,
            itemsLength: items?.length || 0,
            windowWidth,
          };
        });
        return;
      }

      // if items are not yet rendered, observe for changes in the list and calculate once they are rendered
      const observer = createBreadcrumbObserver(list, breadcrumbsContainer, setLastCrumbMaxWidth);
      observer.observe(list, { childList: true, subtree: true });

      return () => {
        observer.disconnect();
      };
    }, [itemsForBase, viewportWidth]);

    useEffect(() => {
      if (lastCrumbMaxWidth !== null) {
        setLastItemLabel(truncateLastCrumb(originalLabel as string, lastCrumbMaxWidth, rootRef.current));
      }
    }, [lastCrumbMaxWidth]);

    return (
      <div ref={rootRef}>
        <BaseBreadcrumbs
          collapse={collapse}
          __internal={{ CorporateView: ListItemCorporateView }}
          {...rest}
          overrides={mergeOverrides(overrides(props), customOverrides)}
          items={itemsForBase}
        />
      </div>
    );
  }
);

const ListItemCorporateView: React.ComponentType<{
  item: NonNullable<BreadcrumbsProps['items']>[number];
}> = ({ item }) => {
  const [css] = useStyletron();

  return (
    <Link
      hasIcon={item.icon ? LINK_ICON.before : undefined}
      icon={item.icon}
      href={item.href || '#'}
      {...item}
      className={css({
        maxWidth: 'var(--epods--breadcrumbs-link-max-with, inset)', // `unset` is the deafult value for the neutral theme
        lineHeight: 'var(--epods--breadcrumbs-base-font-link-height, inherit)', // override default link line height 24 px
        color: 'var(--epods--breadcrumbs-base-font-color) !important',
        ':hover': {
          color: 'var(--epods--breadcrumbs-hover-color) !important',
        },
      })}
    >
      <Truncated letterBreak>{item.label}</Truncated>
    </Link>
  );
};
