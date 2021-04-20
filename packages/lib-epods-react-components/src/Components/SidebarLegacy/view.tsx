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
import { Link } from './link';
import { StatefulTooltip } from '../Tooltip';
import { styled } from 'styletron-react';
import { IDummyProps, IItem } from './types';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

type EpoType = IDummyProps;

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
		setSelected(props.itemSelected);
		// TODO: fix lint error, disabled for the moment
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.itemSelected]);

	useEffect(() => {
		collapseHandler(props.isExpanded);
		// TODO: fix lint error, disabled for the moment
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.isExpanded]);

	const handleKeyDown = (e: any, item: any) => {
		if (e.key === 'Enter') {
			setSelected(item.name);
			return item.action();
		}
	};

	const Item = styled('div', ({ open }: any) => ({
		background: open ? 'var(--epods--color-sidebar-hover)' : 'inherit',
		':hover': {
			background: 'var(--epods--color-sidebar-hover)',
			borderRight: '4px solid var(--epods--color-sidebar-hover)',
		},
	}));

	const hasSubItems = props.items && props.items.some((item: any) => item.iconAfter);

	const getItem = (item: IItem, index: number) => {
		const {
			wrap: ItemWrap = React.Fragment,
			wrapAnchor: ItemWrapAnchor = React.Fragment,
			wrapProps: itemWrapProps = {},
			tooltip,
		} = item;
		let Tooltip = React.Fragment,
			tooltipProps = {};
		if (!item.wrap && tooltip) {
			Tooltip = StatefulTooltip as any;
			tooltipProps = tooltip;
		}
		return item.separator ? (
			<hr style={separator(!collapsed)} />
		) : (
			<ItemWrap {...itemWrapProps}>
				<ItemWrapAnchor>
					<Tooltip {...tooltipProps}>
						<Item
							style={
								selected === item.name
									? sidebarItemSelected(collapsed || hasSubItems)
									: sidebarItem(collapsed || hasSubItems)
							}
							open={item.subItemsOpen === true}
							key={item.name}
							onClick={() => (item.name ? setSelected(item.name) : null)}
							tabIndex={index + 1}
							onKeyDown={(e: any) => handleKeyDown(e, item)}
						>
							<Link
								bold
								htmlFor="sideBar"
								collapsed={collapsed || hasSubItems}
								iconBefore={item.icon}
								iconAfter={item.iconAfter}
								label={!collapsed ? '' : item.label}
								url={item.url}
								onClick={item.action}
								iconColor={
									hoverItem.status && hoverItem.item === item.name
										? 'var(--epods--color-background-btn-outline-hover)'
										: 'var(--epods--color-brand-blue)'
								}
								title={item.title}
							/>
						</Item>
					</Tooltip>
				</ItemWrapAnchor>
			</ItemWrap>
		);
	};

	const listItems = (items: IItem[] | undefined) => {
		return (
			items &&
			items.map((item, index) =>
				item.itemsGroup ? (
					<React.Fragment key={index}>
						<hr style={separator(!collapsed)} />
						{item.itemsGroup.map(item => getItem(item, index))}
						<hr style={separator(!collapsed)} />
					</React.Fragment>
				) : (
					getItem(item, index)
				),
			)
		);
	};

	return (
			<div style={collapsed ? sidebarWrapperExpanded(props.alignItems) : sidebarWrapperCollapsed(hasSubItems)}>
				<div style={sidebarTitle}>
					{collapsed && props.title && (
						<div>
							<h4 style={title}>{props.title}</h4>
							<hr style={separator(!collapsed)} />
						</div>
					)}
				</div>
				{props.collapseButtonPosition === 'top' && (
					<div>
						{props.collapseButton !== false && (
							<div style={sidbarCollapse}>
								<Item
									style={sidebarItem(collapsed || hasSubItems)}
									onClick={() => collapseHandler(!collapsed)}
									onKeyDown={(e: any) => e.key === 'Enter' && collapseHandler(!collapsed)}
									tabIndex={props.items && props.items.length + 1}
									onMouseEnter={() => setHoverCollapsed(true)}
									onMouseLeave={() => setHoverCollapsed(false)}
								>
									<Link
										htmlFor="sideBar"
										collapsed={collapsed || hasSubItems}
										iconBefore={!collapsed ? 'navigate_next' : 'navigate_before'}
										label={!collapsed ? '' : props.collapseButtonLabel}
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
				)}
				<div id="top" style={sidebarTopItems}>
					<div id="list" style={sidebarTopList()}>
						{listItems(props.items)}
						{props.children}
					</div>
				</div>
				{props.collapseButtonPosition === 'bottom' && (
					<div id="bottom" style={sidebarBottomItems}>
						{listItems(props.bottomItems)}
						{props.collapseButton !== false && (
							<div style={sidbarCollapse}>
								<Item
									style={sidebarItem(collapsed || hasSubItems)}
									onClick={() => collapseHandler(!collapsed)}
									onKeyDown={(e: any) => e.key === 'Enter' && collapseHandler(!collapsed)}
									tabIndex={props.items && props.items.length + 1}
									onMouseEnter={() => setHoverCollapsed(true)}
									onMouseLeave={() => setHoverCollapsed(false)}
								>
									<Link
										htmlFor="sideBar"
										collapsed={collapsed || hasSubItems}
										iconBefore={!collapsed ? 'navigate_next' : 'navigate_before'}
										label={!collapsed ? '' : props.collapseButtonLabel}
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
				)}
			</div>
	);
};

View.defaultProps = {
	collapseButtonLabel: 'Collapse',
	collapseButtonPosition: 'bottom',
};
