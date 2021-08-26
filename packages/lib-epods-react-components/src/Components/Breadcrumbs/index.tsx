import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../Themes';
import { Link } from '../Link';
import { Tooltip } from '../Tooltip';
import { breadcrumbsHomeIconStyle } from './styles';
import { IItems as _items, ISmartProps } from './types';
import { View } from './view';

export type IItems = _items;
export type BreadcrumbsProps = ISmartProps;

export const Breadcrumbs = React.forwardRef((props: ISmartProps, ref: any) => {
	const { items: initialJsonItems, children = [], uncollapsedItems = 2, ...rest } = props;
	const [displayedItems, updateDisplayedItems] = useState<any>([]);
	const [css, theme]: any = useStyletron();

	const onClickExpand = () => {
		if (items) {
			updateDisplayedItems(items);
		}
	};

	const items =
		initialJsonItems ||
		React.useMemo(() => {
			return React.Children.map(children, ({ props = {} }: any) => {
				return {
					...props,
					label: props.children,
				};
			});
		}, [children]);

	const arrayFirst: IItems[] = React.useMemo(() => {
		return uncollapsedItems > (items?.length || 0) / 2
			? items?.slice(0, (items?.length - 1) / 2) || []
			: items?.slice(0, uncollapsedItems) || [];
	}, [items, uncollapsedItems]);

	const arrayLast: IItems[] = React.useMemo(() => {
		return uncollapsedItems > (items?.length || 0) / 2
			? items?.slice((items?.length - 1) / 2) || []
			: items?.slice(items.length - uncollapsedItems) || [];
	}, [items, uncollapsedItems]);

	useEffect(() => {
		if (items && props.collapse) {
			updateDisplayedItems([...arrayFirst, { ellipsis: true }, ...arrayLast]);
		} else if (items) {
			updateDisplayedItems(items);
		}
	}, [props.collapse, items, arrayFirst, arrayLast]);

	return (
		<View {...rest} ref={ref}>
			{displayedItems &&
				displayedItems.map((item: any, index: number) => {
					const { home, ...itemRest } = item;
					if (item.ellipsis) {
						return (
							<Link key={index} as="button" onClick={onClickExpand}>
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
					if (displayedItems && index === displayedItems.length) {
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
