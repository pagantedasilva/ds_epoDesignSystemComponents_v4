import React, { useState, useEffect } from 'react';
import { Breadcrumbs as BreadcrumbsBW } from 'baseui/breadcrumbs';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import {
	BreadcrumbsStylesListItems,
	breadcrumbsBaseStyle,
	breadcrumbsSeparatorStyle,
	BreadcrumbsStylesList,
} from './styles';
import { Link } from '../Link';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

import { IDummyProps } from './types';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;
export const View: React.FC<EpoType> = (props: EpoType) => {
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
		<ThemeProvider theme={Theme}>
			{newItems && (
				<BreadcrumbsBW
					overrides={overrides}
				>
					{props.children}
					{newItems &&
						newItems.map((item: any, index: number) => {
							if (!(item.allowed === false && item.displayMode === 1)) {
								if (item.ellipsis) {
									return <Link onClick={onclickCollapse} label="..." />;
								}
								if (item.home) {
									return (
										<Link
											removeUnderline
											allowed={item.allowed}
											displayMode={item.displayMode}
											key={index}
											iconBefore="home"
											iconColor={Theme.colors.linkIconColor}
											url={item.home}
										/>
									);
								}
								if (newItems && index == newItems.length - 1) {
									//last item
									return <span key={index}>{item.label}</span>;
								}
								return (
									<Link allowed={item.allowed} displayMode={item.displayMode} key={index} {...item} />
								);
							}
						})}
				</BreadcrumbsBW>
			)}

			{!newItems && (
				<BreadcrumbsBW
					overrides={{ // TODO: Why this overrides is different ??
						ListItem: {
							style: ({ $itemIndex }) => {
								if ($itemIndex === 0 || $itemIndex === 1) return {};
								return {
									...BreadcrumbsStylesListItems,
								};
							},
						},
						Root: {
							style: breadcrumbsBaseStyle,
						},
					}}
				>
					{props.children}
				</BreadcrumbsBW>
			)}
		</ThemeProvider>
	);
};
