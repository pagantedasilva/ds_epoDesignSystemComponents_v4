import {
	BreadcrumbsStylesListItems,
	breadcrumbsBaseStyle,
	breadcrumbsSeparatorStyle,
	BreadcrumbsStylesList,
} from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { ISmartProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

export const overrides = (props: ISmartProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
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
				...getBaseCustomProps(props),
				className: props.className,
				'data-epo': 'epo-breadcrumbs',
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
			},
		},
		Separator: {
			style: breadcrumbsSeparatorStyle,
		},
		Icon: {
			props: {
				overrides: {
					Svg: {
						style: ({ $theme }: any) => ({
							verticalAlign: 'text-top',
						}),
					},
				},
			},
		},
	};
};
