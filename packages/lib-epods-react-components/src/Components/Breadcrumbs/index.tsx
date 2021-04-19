import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { breadcrumbsHomeIconStyle } from './styles';
import { IItems as _items, ISmartProps } from './types';
import { View } from './view';

export type IItems = _items;
export type BreadcrumbsProps = ISmartProps;

export const Breadcrumbs = (props: ISmartProps) => {
	const { items, uncollapsedItems = 2, ...rest } = props;
	const [newItems, updateItems] = useState<any>([]);
	const [css, theme]: any = useStyletron();

	const onclickCollapse = () => {
		if (items) {
			updateItems(items);
		}
	};

	let arrayFirst: IItems[] = [];
	if (uncollapsedItems > (items?.length || 0) / 2) {
		arrayFirst = items?.slice(0, (items?.length - 1) / 2) || [];
	} else {
		arrayFirst = items?.slice(0, uncollapsedItems) || [];
	}

	let arrayLast: IItems[] = [];
	if (uncollapsedItems > (items?.length || 0) / 2) {
		arrayLast = items?.slice((items?.length - 1) / 2, items.length - 1) || [];
	} else {
		arrayLast = items?.slice(items.length - uncollapsedItems - 1, items.length - 1) || [];
	}

	useEffect(() => {
		if (items && props.collapse) {
			updateItems([...arrayFirst, { ellipsis: true }, ...arrayLast]);
		} else if (items) {
			updateItems(items);
		}
	}, [props.collapse, items]);

	return (
		<View {...rest}>
			{props.children}
			{newItems &&
				newItems.map((item: any, index: number) => {
					const { home, ...itemRest } = item;
					if (item.ellipsis) {
						return (
							<Link key={index} as="button" onClick={onclickCollapse}>
								...
							</Link>
						);
					}
					if (item.home) {
						return (
							<Link
								{...itemRest}
								key={index}
								iconBefore={'home'}
								className={css(breadcrumbsHomeIconStyle(theme))}
							/>
						);
					}
					if (newItems && index == newItems.length - 1) {
						return <span key={index}>{item.label}</span>;
					}
					return (
						<Link key={index} iconBefore={item.icon} {...item}>
							{item.label}
						</Link>
					);
				})}
		</View>
	);
};
