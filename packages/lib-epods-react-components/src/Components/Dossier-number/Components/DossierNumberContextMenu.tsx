import React, { useState, useMemo } from 'react';

import { PLACEMENT } from 'baseui/popover';

import { useStyletron } from '../../../Themes';
import { Button } from '../../../Components/Button';
import { Popover } from '../../../Components/Popover';
import { borderRadius } from '../../../Utilities/utils/Theming';
import { MIcon } from '../../../Components/Icon';
import { MoreVert } from '../../../../lib/Icons/MoreVert';
import { cssStyleBySize, itemDossierNumberStyling } from '../styles';

const DossierNumberContextMenu = (props) => {
	const ref = React.useRef<any>(null);
	const [css]: any = useStyletron();
	const { items, size } = props;

	const [highlightedIndex, setHighlightedIndex] = useState(0);
	const [enabledHighlightedIndex, setEnabledHighlightedIndex] = useState(0);
	const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);

	/**
	 * We need internal highlight index because some items might be disabled. 
	 * The highlight should happen only for enabled items
	 */
	const internalHightlightedIndexArray = useMemo(() => {
		let i = 0;
		let result:number[] = [];
		items.forEach((item, index) => {
			if (!item.disabled) {
				result[i] = index;
				i++;
			}
		});

		return result;
	}, [items]);

	return (
		<Popover
			focusLock={false}
			autoFocus={false}
			className={css({
				top: '3px',
				width: '180px'
			})}
			placement={PLACEMENT.bottomLeft}
			size={size}
			inverted
			isOpen={isContextMenuOpen}
			onClick={() => setIsContextMenuOpen(true)}
			onClickOutside={() => setIsContextMenuOpen(false)}
			onEsc={() => setIsContextMenuOpen(false)}
			content={() => {
				return <ul className={'m-0 p-0 ' + css({ listStyleType: 'none' })}>
					{items.map((item, index) => {
						const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

						console.log('highlightedIndex ', highlightedIndex, 'index ', index);

						return <li
							tabIndex={item.disabled ? -1 : 0}
							className={`d-flex px-s py-xs text-regular align-items-center ${flexJustifyItems} ${css({
								color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
								borderColor: highlightedIndex === index ? 'var(--epods--color-border-active)' : 'transparent',
								...borderRadius('var(--epods--border-radius)'),
								...cssStyleBySize(size),
								...itemDossierNumberStyling,
								':hover': {
									backgroundColor: 'var(--epods--color-bg-visited)'
								}
							})}`}
						>
							{item.iconBefore && (
								<MIcon
									icon={item.iconBefore}
									size="var(--epods--icon-size-small)"
									color="var(--epods--color-text-primary)"
									title={item.icon}
									className={css({
										paddingRight: 'var(--epods--space-inset-s)',
										color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
									})}
								/>
							)}
							{item.label}
							{item.iconAfter && (
								<MIcon
									icon={item.iconAfter}
									size="var(--epods--icon-size-small)"
									color="var(--epods--color-text-primary)"
									title={item.icon}
									className={css({
										paddingRight: 'var(--epods--space-inset-s)',
										color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
									})}
								/>
							)}
						</li>
					})}
				</ul>
			}}
			mountNode={ref.current}
			showArrow={false}>
			<div>
				<Button
					size={size}
					className="force-square-height-based"
					theme="tertiary"
					endEnhancer={() => <MoreVert size="small" title="Open menu" />}
					onKeyDown={(event: React.KeyboardEvent<HTMLButtonElement>) => {
						if (isContextMenuOpen && event.code === "Enter") {
							if (items[highlightedIndex].onItemSelect) {
								items[highlightedIndex].onItemSelect();
							}
							return;
						}

						if (isContextMenuOpen) {
							let newIndex = enabledHighlightedIndex + (event.code === "ArrowDown" ? 1 : -1)

							if (newIndex < 0) {
								newIndex = internalHightlightedIndexArray.length - 1;
							}
							if (newIndex >= internalHightlightedIndexArray.length) {
								newIndex = 0;
							}

							if (newIndex >= 0 && newIndex < internalHightlightedIndexArray.length) {
								console.log('internalHightlightIndexArray', internalHightlightedIndexArray);
								console.log('newIndex', internalHightlightedIndexArray[newIndex]);
								console.log('highlightedIndex', highlightedIndex);
								setEnabledHighlightedIndex(newIndex);
								setHighlightedIndex(internalHightlightedIndexArray[newIndex]);
							}
						}
					}}
				/>
				<span ref={ref}></span>
			</div>
		</Popover>
	);
};

export default DossierNumberContextMenu;