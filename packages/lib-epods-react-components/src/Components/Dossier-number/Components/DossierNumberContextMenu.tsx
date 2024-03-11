import React, { useState, useMemo } from 'react';

import { PLACEMENT } from 'baseui/popover';

import { useStyletron } from '../../../Themes';

import { Button } from '../../../Components/Button';
import { Popover } from '../../../Components/Popover';
import { MIcon } from '../../../Components/Icon';
import { MoreVert } from '../../../Icons/MoreVert';

import { borderRadius } from '../../../Utilities/utils/Theming';

import { cssStyleBySize, itemDossierNumberStyling } from '../styles';
import { LayerTooltip } from '../../Layer';

const DossierNumberContextMenu = (props) => {
	const ref = React.useRef<any>(null);
	const [css]: any = useStyletron();
	const { items, size, disabled } = props;

	const [highlightedIndex, setHighlightedIndex] = useState(0);
	const [enabledHighlightedIndex, setEnabledHighlightedIndex] = useState(0);
	const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);

	/**
	 * We need internal highlight index because some items might be disabled. 
	 * The highlight should happen only for enabled items
	 */
	const internalHightlightedIndexArray = useMemo(() => {
		let i = 0;
		let result: number[] = [];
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
			popoverMargin={4}
			className={css({
				width: '180px',
				padding: '0px',
				marginTop: 'var(--epods--space-inset-s)',
				boxShadow: 'var(--epods--box-shadow-third-bottom)',		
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

						return <li
							key={item.label + item.href}
							tabIndex={item.disabled ? -1 : 0}
							className={`d-flex px-s py-s text-regular align-items-center ${flexJustifyItems} ${css({
								color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
								...borderRadius('var(--epods--border-radius)'),
								...cssStyleBySize(size),
								...itemDossierNumberStyling,
								':hover': {
									backgroundColor: 'var(--epods--color-bg-visited)'
								},
								borderColor: 'transparent',
								borderWidth: '1px',
								borderStyle: 'solid',
								backgroundColor: highlightedIndex === index ? 'var(--epods--color-bg-active)' : 'transparent',								
								fontFamily: highlightedIndex === index ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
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
				<LayerTooltip placement='auto' triggerType='hover' mouseTooltipLifetime={100} mouseTooltipDelay={2000} content="More actions">
					<Button
						isSelected={isContextMenuOpen}
						aria-label={disabled}
						disabled={disabled}
						size={size}
						className="force-square-height-based ml-xs"
						theme="tertiary-phantom"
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
									setEnabledHighlightedIndex(newIndex);
									setHighlightedIndex(internalHightlightedIndexArray[newIndex]);
								}
							}
						}}
					/>
				</LayerTooltip>
				<span ref={ref}></span>
			</div >
		</Popover >
	);
};

export default DossierNumberContextMenu;