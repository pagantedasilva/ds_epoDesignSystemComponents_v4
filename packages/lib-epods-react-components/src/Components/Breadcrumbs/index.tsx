import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../Themes';
import { Link } from '../Link';
import { Tooltip } from '../Tooltip';
import { breadcrumbsHomeIconStyle } from './styles';
import { IItems as _items, ISmartProps } from './types';
import { View } from './view';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme, BaseProvider } from '../../Themes';

export const TestBreadcrumbs = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<View {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};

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

	const itemsBeforeEllipsis: IItems[] = React.useMemo(() => {
		return uncollapsedItems > (items?.length || 0) / 2
			? items?.slice(0, (items?.length - 1) / 2) || []
			: items?.slice(0, uncollapsedItems) || [];
	}, [items, uncollapsedItems]);

	const itemsAfterEllipsis: IItems[] = React.useMemo(() => {
		return uncollapsedItems > (items?.length || 0) / 2
			? items?.slice((items?.length - 1) / 2) || []
			: items?.slice(items.length - uncollapsedItems) || [];
	}, [items, uncollapsedItems]);

	useEffect(() => {
		const newItems = props.collapse ? [...itemsBeforeEllipsis, { ellipsis: true }, ...itemsAfterEllipsis] : items;

		updateDisplayedItems(newItems);
	}, [props.collapse, items, itemsBeforeEllipsis, itemsAfterEllipsis]);

	return (
		<View {...rest} ref={ref}>
			{displayedItems?.map((item: any, index: number) => {
				const { home, ...itemRest } = item;
				const key = `${item.label}_${index}`;

				if (item.ellipsis) {
					return (
						<Link key={key} as="button" onClick={onClickExpand}>
							...
						</Link>
					);
				}
				if (item.home || item.iconBefore === 'home') {
					return (
						<Tooltip content="Homepage" placement="bottomLeft">
							<Link
								{...itemRest}
								key={key}
								iconBefore={'home'}
								className={css(breadcrumbsHomeIconStyle(theme))}
								aria-label="Homepage"
							/>
						</Tooltip>
					);
				}
				if (displayedItems && index === displayedItems.length) {
					return <span key={key}>{item.label}</span>;
				}
				if (item.href) {
					return (
						<Link key={key} iconBefore={item.icon} {...item}>
							{item.label}
						</Link>
					);
				}
				return <span key={key}>{item.label}</span>;
			})}
		</View>
	);
});
