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
			style: ({ $theme }: any) => {
				// if ($itemIndex === 0 || $itemIndex === 1) return {};
				return { ...BreadcrumbsStylesListItems($theme) };
			},
		},
		List: {
			style: ({ $theme }: any) => {
				return { ...BreadcrumbsStylesList($theme) };
			},
		},
		Root: {
			style: ({ $theme }: any) => {
				return { ...breadcrumbsBaseStyle($theme) };
			},
			props: {
				...props,
				...getBaseCustomProps(props),
				'data-epo': 'epo-breadcrumbs',
			},
		},
		Separator: {
			style: ({ $theme }: any) => {
				return { ...breadcrumbsSeparatorStyle($theme) };
			},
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
