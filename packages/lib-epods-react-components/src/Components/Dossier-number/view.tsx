import React, { useState, useEffect, useRef } from 'react';

import { PLACEMENT } from 'baseui/popover';

import * as meta from '../../meta-data.json';

import { useStyletron } from '../../Themes';
import { Popover, StatefulPopover } from '../Popover';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';

import { ArrowForward } from '../../../lib/Icons/ArrowForward';
import { MoreVert } from '../../../lib/Icons/MoreVert';

import { IDummyProps } from './types';
import { Input } from '../Input';

import { focusRingNoGap } from '../../Themes/base/focusRing';
import { borderRadius } from '../../Utilities/utils/Theming';
import { MIcon } from '../Icon';
import { List } from '../List';
import { containerWidthBySize, cssStyleBySize, iconSize, itemDossierNumberStyling, popoverStylesBySize } from './styles';
import DossierNumberContextMenu from './Components/DossierNumberContextMenu';

// const ListItemStyle = ({ $isHighlighted, $disabled }: { $isHighlighted: boolean; $disabled: boolean }) => {
// 	return {
// 		backgroundColor: $isHighlighted && !$disabled ? 'var(--epods--color-blue-50)' : 'none',
// 		border: 'var(--epods--border-width) solid transparent',
// 		paddingTop: 'var(--epods--space-inset-xs)',
// 		paddingBottom: 'var(--epods--space-inset-xs)',
// 		paddingLeft: 'var(--epods--space-inset-s)',
// 		paddingRight: 'var(--epods--space-inset-s)',
// 		':hover': {
// 			border: $disabled
// 				? 'var(--epods--border-width) solid transparent'
// 				: '1px solid var(--epods--color-grey-950)',
// 			backgroundColor: 'transparent',
// 		},
// 	};
// };

// const Menu = props => {
// 	const [css] = useStyletron();

// 	return (
// 		<List
// 			styleListContainer={{
// 				width: '180px',
// 				boxShadow: '0 0 0 transparent',
// 			}}
// 			onItemSelect={item => {
// 				props.onItemSelect(item);
// 				props.close();
// 			}}
// 			items={props.items}
// 			hideFocusRing
// 			overrides={{
// 				List: {
// 					style: {
// 						width: '180px',
// 					},
// 				},
// 				Option: {
// 					props: {
// 						getItemLabel: (item: any) => {
// 							const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

// 							return (
// 								<div
// 									className={`d-flex text-regular align-items-center ${flexJustifyItems} ${css({
// 										color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
// 									})}`}
// 								>
// 									{item.iconBefore && (
// 										<MIcon
// 											icon={item.iconBefore}
// 											size="var(--epods--icon-size-small)"
// 											color="var(--epods--color-text-primary)"
// 											title={item.icon}
// 											className={css({
// 												paddingRight: 'var(--epods--space-inset-s)',
// 												color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
// 											})}
// 										/>
// 									)}
// 									{item.label}
// 									{item.iconAfter && (
// 										<MIcon
// 											icon={item.iconAfter}
// 											size="var(--epods--icon-size-small)"
// 											color="var(--epods--color-text-primary)"
// 											title={item.icon}
// 											className={css({
// 												paddingRight: 'var(--epods--space-inset-s)',
// 												color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
// 											})}
// 										/>
// 									)}
// 								</div>
// 							);
// 						},
// 						overrides: {
// 							ListItem: {
// 								style: ListItemStyle,
// 							},
// 						},
// 					},
// 				},
// 			}}
// 		/>
// 	);
// };

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	/**
	 * Size
	 * Icons
	 * theme
	 */
	const {
		dossiers,
		size = 'default',
		inputPlaceholder = 'Search for dossier',
		actionIcon,
		onListOpen,
		onListClose,
		listPlacement = PLACEMENT.bottomLeft,
		buttonOverrides,
		popoverMountNode,
		ignoreBoundary,
		buttonClassName,
		popoverProps,
		buttonProps,
		popoverOverrides,
		type = 'button',
		arialLabel = 'Search for dossier',
		actionButtonTooltip = 'Search',
		headerList,
		enableContextMenu = false,
		contextMenuItems,
		...rest
	} = props;
	const [css]: any = useStyletron();

	const [isListOpen, setIsListOpen] = useState(false);
	const [isInputFocused, setInputFocused] = useState(false);
	const [inputValue, setInputValue] = useState('');
	const [filteredDossiers, setFilteredDossiers] = useState(dossiers);
	const [highlightedIndex, setHighlightedIndex] = useState(0);

	const spanRef = useRef<any>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	const containerFocusStyle = isInputFocused ?
		{
			...focusRingNoGap,
			...borderRadius('var(--epods--border-radius)'),
		} : {};

	useEffect(() => {
		if (isListOpen) {
			setHighlightedIndex(0);
		}
	}, [isListOpen]);

	return <div
		ref={ref}
		data-testid="epo-dossier-number"
		className='d-inline-flex'
		{...{
			'data-epo': `epo-dossier-number-${meta.version}`,
			part: `epo-dossier-number-${meta.version}`,
		}}
	>
		<Popover
			autoFocus={false}
			focusLock={false}
			className={css({ ...popoverStylesBySize(size) })}
			showArrow={false}
			placement={listPlacement}
			mountNode={popoverMountNode || spanRef.current}
			ignoreBoundary={ignoreBoundary}
			isOpen={isListOpen}
			popoverMargin={0}
			size={size}
			onClickOutside={() => {
				setIsListOpen(false);
				setInputFocused(false);
			}}
			onEsc={() => {
				setIsListOpen(false);
				setInputFocused(false);
				if (onListClose) {
					onListClose();
				}
			}}
			inverted
			content={() =>
				<ul className={'m-0 p-0 ' + css({ listStyleType: 'none' })}>
					{headerList && <li tabIndex={-1}
						className={`px-s py-xs text-muted ` +
							css({
								...cssStyleBySize(size),
							})}>
						{headerList}
					</li>}
					{filteredDossiers.map((dossier, index) => {
						return <li
							data-index={index}
							tabIndex={-1}
							onClick={() => console.log('item clicked', index)}
							className={'px-s py-xs ' +
								css({
									borderColor: highlightedIndex === index ? 'var(--epods--color-border-active)' : 'transparent',
									...cssStyleBySize(size),
									...itemDossierNumberStyling,
								})}>{dossier}</li>
					})}
				</ul>
			}
			{...popoverProps}
		>
			<div
				onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
					if (event.code === "Enter") {
						setIsListOpen(prev => !prev)
						if (isListOpen) {
							// setInputValue(filteredDossiers[highlightedIndex]);
						}
						return;
					}

					if (isListOpen) {
						let newIndex = highlightedIndex + (event.code === "ArrowDown" ? 1 : -1)
						if (newIndex < 0) {
							newIndex = filteredDossiers.length - 1;
						}
						if (newIndex >= filteredDossiers.length) {
							newIndex = 0;
						}

						if (newIndex >= 0 && newIndex < filteredDossiers.length) {
							setHighlightedIndex(newIndex);
							// setInputValue(filteredDossiers[newIndex]);
						}
					}
				}}
				onFocus={() => {
					inputRef.current?.focus();
					setInputFocused(true);
				}}
				onBlur={() => {
					setInputFocused(false);
					setIsListOpen(false);
				}}
				tabIndex={-1}
				className={'d-inline-flex ' + css({
					...containerWidthBySize(size),
					...containerFocusStyle
				})} ref={containerRef}>
				<Input
					size={size}
					placeholder={inputPlaceholder}
					aria-label="Search for dossier"
					disableFocusRing
					overrides={
						{
							Root: {
								style: () => {
									return {
										borderTopRightRadius: '0px',
										borderBottomRightRadius: '0px',
										borderRightWidth: '0px',
									}
								}
							}
						}}
					inputRef={inputRef}
					onClick={() => {
						setIsListOpen(true);
					}}
					onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
						if (event.key === 'ArrowDown') {
							setIsListOpen(true);
						}
					}}
					value={inputValue}
					onChange={(event) => {
						const { target: { value } } = event;

						setIsListOpen(true);
						setInputValue(value.toUpperCase());

						const newfilteredDossiers = dossiers.filter(dossier => dossier.toUpperCase().includes(value.toUpperCase()));
						setFilteredDossiers(newfilteredDossiers);
					}}
				/>
				<Tooltip content={actionButtonTooltip}>
					<Button
						/**
						 * Check to see if it has to be disabled
						 */
						disabled={false}
						tabIndex={-1}
						className={"force-square-height-based " + buttonClassName}
						{...rest}
						overrides={buttonOverrides}
						size={size}
						type={type}
						theme='tertiary'
						shape='last'
						{...buttonProps}
						startEnhancer={<ArrowForward size={iconSize(size)} />} />
				</Tooltip>
			</div>
		</Popover>
		<span ref={spanRef}></span>
		{enableContextMenu && <DossierNumberContextMenu items={contextMenuItems} size={size} />}
	</div>
});

