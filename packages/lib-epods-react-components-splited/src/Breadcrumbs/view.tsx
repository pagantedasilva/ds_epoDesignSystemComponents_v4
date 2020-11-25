import React, { useState, useEffect } from "react";
import { Breadcrumbs as BreadcrumbsBW } from "baseui/breadcrumbs";
import { ThemeProvider } from "baseui";
import { Theme } from "../themes/epo/index";
import {
  BreadcrumbsStylesListItems,
  breadcrumbsBaseStyle,
  breadcrumbsSeparatorStyle,
  BreadcrumbsStylesList,
} from "./styles";
import { Link } from "../Link";
import { withPermissionsProps } from "../hoc";

import { IDummyProps } from "./types";

type EpoType = IDummyProps & withPermissionsProps;
const View: React.FC<EpoType> = (props: EpoType) => {
  const [newItems, updateItems] = useState<any>([]);

  const onclickCollapse = () => {
    if (props.items) {
      updateItems(props.items);
    }
  };

  useEffect(() => {
    if (props.items && props.collapse) {
      // && props.collapseItems && props.items.length >= props.collapseItems) {
      updateItems([
        props.items[0],
        props.items[1],
        { ellipsis: true },
        props.items[props.items.length - 2],
        props.items[props.items.length - 1],
      ]);
    } else if (props.items) {
      updateItems(props.items);
    }
  }, [props.collapse, props.items]);

  return (
    <ThemeProvider theme={Theme}>
      {newItems && (
        <BreadcrumbsBW
          overrides={{
            ListItem: {
              style: () => {
                // if ($itemIndex === 0 || $itemIndex === 1) return {};
                return { ...BreadcrumbsStylesListItems };
              },
            },
            List: {
              style: () => {
                return { ...BreadcrumbsStylesList };
              },
            },
            Root: {
              style: breadcrumbsBaseStyle,
            },
            Separator: {
              style: breadcrumbsSeparatorStyle,
            },
          }}
        >
          {props.children}
          {newItems &&
            newItems.map((item: any, index: number) => {
              if (!(item.allowed === false && item.displayMode === 1)) {
                if (item.ellipsis) {
                  return <Link onClick={onclickCollapse} label="..." />;
                }
                if (item.home) {
                  return (
                    <Link
                      removeUnderline
                      allowed={item.allowed}
                      displayMode={item.displayMode}
                      key={index}
                      iconBefore="home"
                      iconColor={Theme.colors.linkIconColor}
                      url={item.home}
                    />
                  );
                }
                if (newItems && index == newItems.length - 1) {
                  //last item
                  return <span key={index}>{item.label}</span>;
                }
                return (
                  <Link
                    allowed={item.allowed}
                    displayMode={item.displayMode}
                    key={index}
                    {...item}
                  />
                );
              }
            })}
        </BreadcrumbsBW>
      )}

      {!newItems && (
        <BreadcrumbsBW
          overrides={{
            ListItem: {
              style: ({ $itemIndex }) => {
                if ($itemIndex === 0 || $itemIndex === 1) return {};
                return {
                  ...BreadcrumbsStylesListItems,
                };
              },
            },
            Root: {
              style: breadcrumbsBaseStyle,
            },
          }}
        >
          {props.children}
        </BreadcrumbsBW>
      )}
    </ThemeProvider>
  );
};

export default View;
