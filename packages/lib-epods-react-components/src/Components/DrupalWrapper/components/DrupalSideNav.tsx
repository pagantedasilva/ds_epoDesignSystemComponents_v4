import { SideNavItem } from '../types';
import { useStyletron } from '../../../Themes';
import React, { useMemo, useState, useEffect } from 'react';
import { SIDEBAR_BASE_STYLES, NO_BORDER, ACTIVE_LINK } from '../const';
import { Button } from '../../Button';
import { FocusManager, ArrowDirection } from '../../../Lib/FocusManager';
import { SidebarItem } from './SidebarItem';

export const DrupalSideNav = (props: { items?: SideNavItem[]; root: string }) => {
	const [css] = useStyletron();
	const initialItems = useMemo(() => props.items, [props.items]);

	const [items, setItems] = useState<SideNavItem[] | undefined>(initialItems);
	const [isNestedItem, setIsNestedItem] = useState<boolean>(false);

	const displayNestedMenu = (index: number) => {
		setItems(items![index].items!);
		setIsNestedItem(true);
	};

	const displayRootMenu = (e: React.MouseEvent) => {
		e.stopPropagation();
		setItems(props.items);
		setIsNestedItem(false);
	};

	const sidebarItems = items?.map((item: SideNavItem, index: number) => {
		const displayRoot = isNestedItem && index === 0;

		return (
			<li key={item.id} className={item.isActive ? css({ ...ACTIVE_LINK, padding: 0, margin: 0 }) : 'm-0 p-0'}>
				{displayRoot && (
					<div className={css(SIDEBAR_BASE_STYLES)}>
						<Button
							iconBefore="keyboard_arrow_left"
							shape="pill"
							theme="secondary"
							aria-label="Back to root menu"
							overrides={{
								BaseButton: {
									style: () => ({
										...NO_BORDER,
										backgroundColor: '#D9DDE3',
									}),
								},
							}}
							onClick={displayRootMenu}
						/>
						<p className="m-0 pl-s">{props.root}</p>
					</div>
				)}
				<SidebarItem item={item} onClickNextLevel={() => displayNestedMenu(index)} />
			</li>
		);
	});

	return (
		<>
			<div
				className={css({
					width: '244px',
					backgroundColor: '#EEEFF2',
				})}
			>
				<FocusManager
					direction={ArrowDirection.UpDown}
					whitelistSelector='button[data-epo="list-option-button"]'
					enableLooping
				>
					<ul className={css({ padding: 0, margin: 0, listStyle: 'none' })}>{sidebarItems}</ul>
				</FocusManager>
			</div>
		</>
	);
};
