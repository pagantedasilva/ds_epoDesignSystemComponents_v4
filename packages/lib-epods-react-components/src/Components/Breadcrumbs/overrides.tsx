import {
  BreadcrumbsStylesListItems,
  breadcrumbsBaseStyle,
  BreadcrumbsStylesList,
  breadcrumbsSeparatorStyle,
} from './styles';
import { ISmartProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import meta from '../../meta-data.json';

export const overrides = (props: ISmartProps) => {
  const { collapse, collapsePopover, ...rest } = props;
  return {
    ListItem: {
      style: () => {
        return { ...BreadcrumbsStylesListItems };
      },
    },
    List: {
      style: () => {
        return { ...BreadcrumbsStylesList };
      },
    },
    Root: {
      style: () => {
        return { ...breadcrumbsBaseStyle };
      },
      props: {
        ...rest,
        ...getBaseCustomProps(props),
        'data-epo': `epo-breadcrumbs-${meta.version}`,
        part: `epo-breadcrumbs-${meta.version}`,
      },
    },
    Separator: {
      style: () => {
        return { ...breadcrumbsSeparatorStyle };
      },
    },
    Icon: {
      props: {
        overrides: {
          Svg: {
            props: {
              title: undefined,
              'aria-hidden': true,
            },
            style: () => ({
              verticalAlign: 'text-top',
              pointerEvents: 'none',
            }),
          },
        },
      },
    },
  };
};
