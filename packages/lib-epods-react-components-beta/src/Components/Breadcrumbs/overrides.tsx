import {
	BreadcrumbsStylesListItems,
	breadcrumbsBaseStyle,
	breadcrumbsSeparatorStyle,
	BreadcrumbsStylesList,
} from './styles';

export const overrides = {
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
    Icon: {
        props: {
          overrides: {
            Svg: {
              style: ({ $theme }: any) => ({
                verticalAlign: "text-top",
              })
            }
          }
        }
      }
}