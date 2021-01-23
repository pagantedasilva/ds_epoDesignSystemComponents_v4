/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect } from 'react';
import {
	sidebarWrapperCollapsed,
	sidebarItem,
	sidebarWrapperExpanded,
	sidebarItemSelected,
	title,
	separator,
	sidebarTopItems,
	sidebarBottomItems,
	sidebarTopList,
	sidbarCollapse,
	sidebarTitle,
} from './styles';
import { ThemeProvider } from 'baseui';
import { Link } from '../Link';
import { styled } from 'styletron-react';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps, IItem } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const [selected, setSelected] = React.useState(props.itemSelected);
	const [collapsed, setCollapsed] = React.useState(props.isExpanded);
	const [hoverCollapsed, setHoverCollapsed] = React.useState(false);
	const [hoverItem, setHover] = React.useState<any>({ status: false, item: '' });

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

	const Item = styled('div', {
		':hover': {
			background: 'var(--epods--color-sidebar-hover)',
			borderRight: '4px solid var(--epods--color-sidebar-hover)',
		},
	});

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
								onMouseEnter={() => setHover({ status: true, item: item.name })}
								onMouseLeave={() => setHover({ status: false, item: item.name })}
							>
								<Link
									bold
									htmlFor="sideBar"
									collapsed={collapsed}
									iconBefore={item.icon}
									label={!collapsed ? '' : item.label}
									url={item.url}
									onClick={item.action}
									allowed={!(item.allowed === false)}
									displayMode={item.displayMode}
									iconColor={
										hoverItem.status && hoverItem.item === item.name
											? 'var(--epods--color-background-btn-outline-hover)'
											: 'var(--epods--color-brand-blue)'
									}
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
						onMouseEnter={() => setHover({ status: true, item: item.name })}
						onMouseLeave={() => setHover({ status: false, item: item.name })}
					>
						<Link
							htmlFor="sideBar"
							collapsed={collapsed}
							iconBefore={item.icon}
							label={!collapsed ? '' : item.label}
							url={item.url}
							onClick={item.action}
							allowed={!(item.allowed === false)}
							displayMode={item.displayMode}
							iconColor={
								hoverItem.status && hoverItem.item == item.name
									? 'var(--epods--color-background-btn-outline-hover)'
									: 'var(--epods--color-brand-blue)'
							}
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

	return (
		<ThemeProvider theme={Theme}>
			<div style={collapsed ? sidebarWrapperExpanded(props.alignItems) : sidebarWrapperCollapsed}>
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
								onMouseEnter={() => setHoverCollapsed(true)}
								onMouseLeave={() => setHoverCollapsed(false)}
							>
								<Link
									htmlFor="sideBar"
									collapsed={collapsed}
									iconBefore={!collapsed ? 'navigate_next' : 'navigate_before'}
									label={!collapsed ? '' : 'Collapse'}
									iconColor={
										hoverCollapsed
											? 'var(--epods--color-background-btn-outline-hover)'
											: 'var(--epods--color-brand-blue)'
									}
								/>
							</Item>
						</div>
					)}
				</div>
			</div>
		</ThemeProvider>
	);
};
