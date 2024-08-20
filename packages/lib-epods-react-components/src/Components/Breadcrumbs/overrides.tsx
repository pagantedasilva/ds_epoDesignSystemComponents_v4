import {
  BreadcrumbsStylesListItems,
  breadcrumbsBaseStyle,
  breadcrumbsSeparatorStyle,
  BreadcrumbsStylesList,
} from './styles';
import { ISmartProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';

export const overrides = (props: ISmartProps) => {
  const { collapse, ...rest } = props;
  return {
    ListItem: {
      style: ({ $theme }: any) => {
        return { ...BreadcrumbsStylesListItems };
      },
    },
    List: {
      style: ({ $theme }: any) => {
        return { ...BreadcrumbsStylesList };
      },
    },
    Root: {
      style: ({ $theme }: any) => {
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
      style: ({ $theme }: any) => {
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
            style: ({ $theme }: any) => ({
              verticalAlign: 'text-top',
              pointerEvents: 'none',
            }),
          },
        },
      },
    },
  };
};
