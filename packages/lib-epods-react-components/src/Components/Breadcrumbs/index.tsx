import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { Tooltip } from '../Tooltip';
import { breadcrumbsHomeIconStyle } from './styles';
import { IItems as _items, ISmartProps } from './types';
import { View } from './view';

export type IItems = _items;
export type BreadcrumbsProps = ISmartProps;

export const Breadcrumbs = React.forwardRef((props: ISmartProps, ref: any) => {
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
		arrayLast = items?.slice((items?.length - 1) / 2) || [];
	} else {
		arrayLast = items?.slice(items.length - uncollapsedItems) || [];
	}

	useEffect(() => {
		if (items && props.collapse) {
			updateItems([...arrayFirst, { ellipsis: true }, ...arrayLast]);
		} else if (items) {
			updateItems(items);
		}
	}, [props.collapse, items, arrayFirst, arrayLast]);

	return (
		<View {...rest} ref={ref}>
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
							<Tooltip content="Homepage" placement="bottomLeft">
								<Link
									{...itemRest}
									key={index}
									iconBefore={'home'}
									className={css(breadcrumbsHomeIconStyle(theme))}
									aria-label="Homepage"
								/>
							</Tooltip>
						);
					}
					if (newItems && index == newItems.length) {
						return <span key={index}>{item.label}</span>;
					}
					if (item.href) {
						return (
							<Link key={index} iconBefore={item.icon} {...item}>
								{item.label}
							</Link>
						);
					}
					return <span>{item.label}</span>;
				})}
		</View>
	);
});
