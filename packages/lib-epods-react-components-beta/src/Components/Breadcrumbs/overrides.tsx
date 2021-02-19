import {
  BreadcrumbsStylesListItems,
  breadcrumbsBaseStyle,
  breadcrumbsSeparatorStyle,
  BreadcrumbsStylesList,
} from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const overrides = (props: any) => {
	const HTMLAttrs = getHTMLAttributes(props)
  return {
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
      props: {
        id: props.id,
        key: props.HtmlKey,
        ref: props.HtmlRef,
        title: props.HtmlTitle,
        className: props.className,
        'data-epo': 'epo-breadcrumbs',
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
      }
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
}