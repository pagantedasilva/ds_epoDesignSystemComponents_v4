/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect } from 'react';
import {
	sidebarWrapperCollapsed,
	sidebarItem,
	sidebarWrapperExpanded,
	sidebarContent,
	sidebarItemSelected,
	sidebarHeader,
	sidebarSeparator,
	title,
	separator,
	sidebarTopItems,
	sidebarBottomItems,
	sidebarTopList,
	sidbarCollapse,
	sidebarTitle,
} from './styles';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { Link } from '../link';
import { styled } from 'styletron-react';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps, IItem } from './types';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const { widthExpanded = 'var(--epods--sidebar-width)', ...rest } = props;
	const [selected, setSelected] = React.useState(props.itemSelected);
	const [collapsed, setCollapsed] = React.useState(props.isExpanded);

	const collapseHandler = (isExpanded: boolean | undefined) => {
		setCollapsed(isExpanded);
		props.onExpand && props.onExpand(isExpanded || false);
	};

	useEffect(() => {
		collapseHandler(props.isExpanded);
		setSelected(props.itemSelected);
		// TODO: fix lint error, disabled for the moment
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.isExpanded, props.itemSelected]);

	const handleKeyDown = (e: any, item: any) => {
		if (e.key === 'Enter') {
			setSelected(item.name);
			return item.action();
		}
	};

	const listItems = (items: IItem[] | undefined) => {
		return (
			items &&
			items.map((item, index) =>
				item.itemsGroup ? (
					<React.Fragment key={index}>
						<hr style={separator} />
						{item.itemsGroup.map(item => (
							<Item
								style={selected === item.name ? sidebarItemSelected(collapsed) : sidebarItem(collapsed)}
								key={item.name}
								onClick={() => (item.name ? setSelected(item.name) : null)}
								tabIndex={index + 1}
								onKeyDown={(e: any) => handleKeyDown(e, item)}
							>
								<Link
									bold
									for={'sideBar'}
									collapsed={collapsed}
									iconBefore={item.icon}
									label={!collapsed ? '' : item.label}
									url={item.url}
									onClick={item.action}
									allowed={!(item.allowed === false)}
									displayMode={item.displayMode}
									tooltip={
										!props.scrollable && item.tooltip
											? { content: item.tooltip, position: 'right' }
											: undefined
									}
								/>
							</Item>
						))}
						<hr style={separator} />
					</React.Fragment>
				) : (
					<Item
						style={selected === item.name ? sidebarItemSelected(collapsed) : sidebarItem(collapsed)}
						key={item.name}
						onClick={() => (item.name ? setSelected(item.name) : null)}
						onKeyDown={(e: any) => handleKeyDown(e, item)}
						tabIndex={index + 1}
					>
						<Link
							for={'sideBar'}
							collapsed={collapsed}
							iconBefore={item.icon}
							label={!collapsed ? '' : item.label}
							url={item.url}
							onClick={item.action}
							allowed={!(item.allowed === false)}
							displayMode={item.displayMode}
							tooltip={
								!props.scrollable && item.tooltip
									? { content: item.tooltip, position: 'right' }
									: undefined
							}
						/>
					</Item>
				),
			)
		);
	};

	const Item = styled('div', {
		':hover': {
			background: ' #f4f4f4',
			borderLeft: '4px solid #f4f4f4',
			borderRight: '4px solid #f4f4f4',
		},
	});
	return (
		<ThemeProvider theme={Theme}>
			<div
				style={collapsed ? sidebarWrapperExpanded(props.alignItems) : sidebarWrapperCollapsed}
				/* {...rest} */
			>
				<div style={sidebarTitle}>
					{collapsed && props.title && (
						<div>
							<h4 style={title}>{props.title}</h4>
							<hr style={separator} />
						</div>
					)}
				</div>
				<div id="top" style={sidebarTopItems}>
					<div id="list" style={sidebarTopList(!collapsed)}>
						{listItems(props.items)}
						{props.children}
					</div>
				</div>
				<div id="bottom" style={sidebarBottomItems}>
					{listItems(props.bottomItems)}
					{props.collapseButton !== false && (
						<div style={sidbarCollapse}>
							<Item
								style={sidebarItem(collapsed)}
								onClick={() => collapseHandler(!collapsed)}
								onKeyDown={(e: any) => e.key === 'Enter' && collapseHandler(!collapsed)}
								tabIndex={props.items && props.items.length + 1}
							>
								<Link
									for={'sideBar'}
									iconBefore={'compare_arrows'}
									label={!collapsed ? '' : 'Collapse'}
								/>
							</Item>
						</div>
					)}
				</div>
			</div>
		</ThemeProvider>
	);
};
