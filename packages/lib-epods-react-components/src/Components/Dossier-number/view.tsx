import React, { useState, useEffect, useRef } from 'react';

import { PLACEMENT } from 'baseui/popover';

import * as meta from '../../meta-data.json';

import { useStyletron } from '../../Themes';
import { Popover } from '../Popover';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';

import { ArrowForward } from '../../../lib/Icons/ArrowForward';

import { IDummyProps } from './types';
import { Input } from '../Input';

import { focusRingNoGap } from '../../Themes/base/focusRing';
import { borderRadius } from '../../Utilities/utils/Theming';
import { getSize } from '../Sidebar/styles';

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

	const cssStyleBySize = (size) => {
		const typographyStyles = {
			'mini': {
				fontSize: 'var(--epods--font-size-c6)',
				lineHeight: 'var(--epods--font-size-h6)',
				marginTop: 'var(--epods--space-inset-xxs)',
			},
			'compact': {
				fontSize: 'var(--epods--font-size-h5)',
				lineHeight: 'var(--epods--font-size-h5)',
				marginTop: 'var(--epods--space-inset-xxs)',
			},
		}

		return typographyStyles[size];
	}

	const getIconSize = (size) => {
		const iconSizes = {
			'mini': 'small',
			'compact': 'small'
		}
		return iconSizes[size];
	}

	const popoverStylesBySize = (size) => {
		const popoverSizes = {
			'mini': {
				top: '2px',
				width: '177px',
			},
			'compact': {
				top: '4px',
				width: '220px',
			},
		}

		return popoverSizes[size];
	}

	const containerWidthBySize = (size) => {
		const containerSizes = {
			'mini': {
				maxWidth: '178px',
			},
			'compact': {
				maxWidth: '198px',
			},
		}

		return containerSizes[size]
	}

	return <div
		data-testid="epo-dossier-number"
		{...{
			'data-epo': `epo-dossier-number-${meta.version}`,
			part: `epo-dossier-number-${meta.version}`,
		}}
	>
		<Popover
			className={css({ ...popoverStylesBySize(size) })}
			showArrow={false}
			placement={listPlacement}
			mountNode={popoverMountNode || spanRef.current}
			ignoreBoundary={ignoreBoundary}
			isOpen={isListOpen}
			popoverMargin={0}
			size={size}
			// onClick={event => {
			// 	console.log('onClick popover');
			// }}
			onClickOutside={(event) => {
				console.log('on clickoutside popover');
				setIsListOpen(false);
				setInputFocused(true);
				// inputRef.current?.focus();
			}}
			onEsc={() => {
				setIsListOpen(false);
				setInputFocused(true);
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
								border: 'green 1px solid',
							})}>
						{headerList}
					</li>}
					{filteredDossiers.map((dossier, index) => {
						return <li
							data-index={index}
							tabIndex={0}
							onClick={() => console.log('item clicked', index)}
							className={'px-s py-xs ' +
								css({
									borderColor: highlightedIndex === index ? 'var(--epods--color-border-active)' : 'green', // transparent
									borderWidth: '1px',
									borderStyle: 'solid',
									...borderRadius('var(--epods--border-radius)'),
									...cssStyleBySize(size),
									':hover': {
										backgroundColor: 'var(--epods--color-bg-visited)'
									}
								})}>{dossier}</li>
					})}
				</ul>
			}
			{...popoverProps}
		>
			<div
				onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
					if (event.code === "Enter") {
						setIsListOpen(prev => !prev)
						if (isListOpen) {
							setInputValue(filteredDossiers[highlightedIndex]);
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

						console.log('highlight index', newIndex)
						if (newIndex >= 0 && newIndex < filteredDossiers.length) {
							setHighlightedIndex(newIndex);
							setInputValue(filteredDossiers[newIndex]);
						}
					}
				}}
				onFocus={() => {
					inputRef.current?.focus();
					setInputFocused(true);
				}}
				tabIndex={0}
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
						console.log('onClick input');
						setIsListOpen(true);
						// containerRef.current?.focus();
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
						className={buttonClassName}
						{...rest}
						overrides={buttonOverrides}
						size={size}
						type={type}
						theme='tertiary'
						shape='last'
						{...buttonProps}
						startEnhancer={<ArrowForward size={getIconSize(size)} />} />

				</Tooltip>
			</div>
		</Popover>
		<span ref={spanRef}></span>
	</div>
});

