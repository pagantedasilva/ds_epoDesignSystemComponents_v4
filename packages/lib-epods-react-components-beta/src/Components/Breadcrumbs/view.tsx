import React, { useState, useEffect } from 'react';
import { Breadcrumbs as BreadcrumbsBW } from 'baseui/breadcrumbs';
import { Link } from '../Link';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { MIcon } from '../Icon';

export const View: React.FC<IDummyProps> = (props: IDummyProps) => {
	// TODO: move to smart component (index.tsx)
	const [newItems, updateItems] = useState<any>([]);

	// TODO: move to smart component (index.tsx)
	const onclickCollapse = () => {
		if (props.items) {
			updateItems(props.items);
		}
	};

	// TODO: move to smart component (index.tsx)
	useEffect(() => {
		if (props.items && props.collapse) {
			// && props.collapseItems && props.items.length >= props.collapseItems) {
			updateItems([
				props.items[0],
				props.items[1],
				{ ellipsis: true },
				props.items[props.items.length - 2],
				props.items[props.items.length - 1],
			]);
		} else if (props.items) {
			updateItems(props.items);
		}
	}, [props.collapse, props.items]);

	return (
		<BreadcrumbsBW
			overrides={overrides(props)}
			{...props}
		>
			{props.children}
			{newItems &&
				newItems.map((item: any, index: number) => {
					if (item.ellipsis) {
						return <Link onClick={onclickCollapse} label="..." />;
					}
					if (item.home) {
						return (
							<Link
								removeUnderline
								displayMode={item.displayMode}
								key={index}
								url={item.home}
							><MIcon icon="home" style={{ fontSize: '18px', verticalAlign: 'sub' }} /></Link>
						);
					}
					if (newItems && index == newItems.length - 1) {
						//last item
						return <span key={index}>{item.label}</span>;
					}
					return (
						<Link displayMode={item.displayMode} key={index} {...item} />
					)
				})}
		</BreadcrumbsBW>
	);
};
