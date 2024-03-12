import React, { useState, useEffect, useRef } from 'react';

import { PLACEMENT } from 'baseui/popover';

import * as meta from '../../meta-data.json';

import { useStyletron } from '../../Themes';
import { Popover } from '../Popover';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';
import { FormControl } from '../Form-control';
import { Input } from '../Input';

import { ArrowForward } from '../../Icons/ArrowForward';

import { IDummyProps } from './types';

import { focusRingOutline } from '../../Themes/base/focusRing';
import { borderRadius } from '../../Utilities/utils/Theming';
import {
	containerStyleBySize,
	cssStyleBySize,
	iconSize,
	itemDossierNumberStyling,
	popoverStylesBySize,
} from './styles';
import DossierNumberContextMenu from './Components/DossierNumberContextMenu';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const {
		dossiers,
		size = 'default',
		inputPlaceholder = 'Enter number',
		actionIcon,
		onListOpen,
		onListClose,
		onItemSelect,
		onInputSelect,
		onButtonClick,
		listPlacement = PLACEMENT.bottomLeft,
		buttonOverrides,
		popoverMountNode,
		ignoreBoundary,
		buttonClassName,
		popoverProps,
		buttonProps,
		popoverOverrides,
		type = 'button',
		arialLabel = 'Enter number',
		actionButtonTooltip = 'Open',
		headerList,
		enableContextMenu = false,
		contextMenuItems,
		errorMessage,
		maxListHeight,
		autofocus,
		defaultValue,
		isErrorRightAligned = false,
		...rest
	} = props;
	const [css]: any = useStyletron();

	const initialDossiers = dossiers;
	const [isListOpen, setIsListOpen] = useState(false);
	const [isInputFocused, setInputFocused] = useState(false);
	const [inputValue, setInputValue] = useState(defaultValue);
	const [filteredDossiers, setFilteredDossiers] = useState(initialDossiers);
	const [highlightedIndex, setHighlightedIndex] = useState(0);
	const [previousValue, setPreviousValue] = useState('');
	const [isContextMenuButtonDisabled, setIsContextMenuButtonDisabled] = useState(!!errorMessage);
	const [previousDossiers, setPreviousDossiers] = useState<string[]>([]);

	const [isError, setIsError] = useState(!!errorMessage);
	const [previousErrorMessage, setPreviousErrorMessage] = useState(errorMessage || '');
	const [previousDefaultValue, setPreviousDefaultValue] = useState(defaultValue);

	const spanRef = useRef<any>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);

	if (errorMessage && previousErrorMessage !== errorMessage) {
		setIsError(true);
		setPreviousErrorMessage(errorMessage);
	}

	if (initialDossiers !== previousDossiers) {
		setFilteredDossiers(initialDossiers);
		setPreviousDossiers(initialDossiers);
	}

	if (defaultValue !== previousDefaultValue) {
		setPreviousDefaultValue(defaultValue);
		setInputValue(defaultValue);
	}

	useEffect(() => {
		if (isError || autofocus) {
			inputRef.current?.focus();
			setInputFocused(true);
		}
	}, [isError, autofocus]);

	const containerFocusStyle = isInputFocused
		? {
				...focusRingOutline,
				...borderRadius('var(--epods--border-radius)'),
		  }
		: {};

	useEffect(() => {
		if (isListOpen) {
			setHighlightedIndex(0);
		}
	}, [isListOpen]);

	const rightCaptionAlignment = isErrorRightAligned
		? {
				right: '0px',
		  }
		: {};

	return (
		<FormControl
			className={css({ margin: '0px' })}
			isCaptionOverlay
			caption={isError ? errorMessage : ''}
			error={isError}
			size={size}
			overlayCaptionMinWidth="100px"
			overlayCaptionMaxWidth="400px"
			overrides={{
				ControlContainer: {
					style: () => {
						return {
							marginBottom: '0px',
						};
					},
				},
				Caption: {
					style: () => ({
						...rightCaptionAlignment,
					}),
				},
			}}
			{...{
				'data-epo': `epo-dossier-number-${meta.version}`,
				part: `epo-dossier-number-${meta.version}`,
			}}
		>
			<div data-testid="epo-dossier-number" className="d-inline-flex">
				<Popover
					autoFocus={false}
					focusLock={false}
					className={css({
						...popoverStylesBySize(size),
						maxHeight: maxListHeight || '400px',
						overflowY: 'auto',
						...borderRadius('4px'),
						padding: '0px',
						marginTop: 'var(--epods--space-inset-s)',
						boxShadow: 'var(--epods--box-shadow-third-bottom)',
						top: '10px',
					})}
					showArrow={false}
					placement={listPlacement}
					mountNode={popoverMountNode || spanRef.current}
					ignoreBoundary={ignoreBoundary}
					isOpen={isListOpen}
					popoverMargin={4}
					size={size}
					onClickOutside={() => {
						setIsListOpen(false);
						setInputFocused(false);
						setInputValue(previousValue);
						setFilteredDossiers(initialDossiers);
						if (onListClose) {
							onListClose();
						}
					}}
					onEsc={() => {
						setIsListOpen(false);
						setInputFocused(false);
						setInputValue(previousValue);
						setFilteredDossiers(initialDossiers);
						if (onListClose) {
							onListClose();
						}
					}}
					inverted
					content={() => (
						<ul
							ref={listRef}
							className={'m-0 p-0 ' + css({ listStyleType: 'none' })}
							onClick={(event) => {
								const target = event.target as HTMLLIElement;
								if (target && target.matches('li')) {
									setInputValue(target.innerText);
									setPreviousValue(target.innerText);
									setIsListOpen(false);
									if (onInputSelect) {
										onInputSelect(target.innerText);
										setIsContextMenuButtonDisabled(false);
									}
								}
							}}
						>
							{headerList && (
								<li
									key="recent-dossier-key"
									tabIndex={-1}
									className={
										`px-s py-s text-muted ` +
										css({
											...cssStyleBySize(size),
										})
									}
								>
									{headerList}
								</li>
							)}

							{filteredDossiers.map((dossier, index) => {
								return (
									<li
										key={dossier}
										data-index={index}
										tabIndex={-1}
										className={
											'px-s py-s ' +
											css({
												backgroundColor:
													highlightedIndex === index
														? 'var(--epods--color-bg-active)'
														: 'transparent',
												...cssStyleBySize(size),
												...itemDossierNumberStyling,
												borderColor: 'transparent',
												borderWidth: '1px',
												borderStyle: 'solid',
											})
										}
									>
										{dossier}
									</li>
								);
							})}
						</ul>
					)}
					{...popoverProps}
				>
					<div
						ref={ref}
						onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
							if (event.code === 'Enter') {
								if (isListOpen) {
									setInputValue(filteredDossiers[highlightedIndex]);
									setPreviousValue(filteredDossiers[highlightedIndex]);
									setFilteredDossiers(initialDossiers);
									setIsContextMenuButtonDisabled(false);
									setIsListOpen(false);
									if (onInputSelect) {
										onInputSelect(inputValue);
									}
								}
								return;
							}

							if (isListOpen && ['ArrowDown', 'ArrowUp'].includes(event.code)) {
								setIsError(false);

								let newIndex = highlightedIndex + (event.code === 'ArrowDown' ? 1 : -1);
								if (newIndex < 0) {
									newIndex = filteredDossiers.length - 1;
								}
								if (newIndex >= filteredDossiers.length) {
									newIndex = 0;
								}

								if (newIndex >= 0 && newIndex < filteredDossiers.length) {
									setHighlightedIndex(newIndex);
									setInputValue(filteredDossiers[newIndex]);

									/**
									 * Scroll when the list is long
									 */
									const selected = listRef.current?.querySelectorAll('li[data-index]')[newIndex];
									if (selected) {
										selected?.scrollIntoView({
											behavior: 'smooth',
											block: 'start',
										});
									}
								}
							}
						}}
						onFocus={() => {
							inputRef.current?.focus();
							setInputFocused(true);
						}}
						tabIndex={-1}
						className={
							'd-inline-flex ' +
							css({
								...containerStyleBySize(size),
								...containerFocusStyle,
							})
						}
					>
						<Input
							size={size}
							error={isError}
							style={{ pointerEvents: 'all' }}
							placeholder={inputPlaceholder}
							aria-label={arialLabel}
							disableFocusRing
							overrides={{
								Root: {
									style: () => {
										return {
											borderTopRightRadius: '0px',
											borderBottomRightRadius: '0px',
											borderRightWidth: '0px',
										};
									},
								},
							}}
							inputRef={inputRef}
							onFocus={() => {
								/**
								 * Input value is set filter has to be done
								 */
								if (inputValue && inputValue.length > 0) {
									const newfilteredDossiers = dossiers.filter((dossier) =>
										dossier.toUpperCase().includes(inputValue.toUpperCase()),
									);
									setFilteredDossiers(newfilteredDossiers);
								}
							}}
							onClick={() => {
								if (!isListOpen) {
									setIsListOpen(true);
								}
								/**
								 * Input value is set filter has to be done
								 */
								if (inputValue && inputValue.length > 0) {
									const newfilteredDossiers = dossiers.filter((dossier) =>
										dossier.toUpperCase().includes(inputValue.toUpperCase()),
									);
									setFilteredDossiers(newfilteredDossiers);
								}
							}}
							onKeyDown={(event) => {
								if (event.key === 'ArrowDown') {
									setIsListOpen(true);
								}
								if (event.key === 'Tab') {
									setIsListOpen(false);
									setInputFocused(false);
								}
							}}
							value={inputValue}
							onChange={(event) => {
								const {
									target: { value },
								} = event;

								setIsError(false);
								setIsContextMenuButtonDisabled(true);

								if (!isListOpen) {
									setIsListOpen(true);
								}

								const newfilteredDossiers = dossiers.filter((dossier) =>
									dossier.toUpperCase().includes(value.toUpperCase()),
								);
								setInputValue(value.toUpperCase());
								setFilteredDossiers(newfilteredDossiers);
							}}
						/>
						<Tooltip content={actionButtonTooltip}>
							<Button
								tabIndex={-1}
								aria-label={inputPlaceholder}
								className={'force-square-height-based ' + buttonClassName}
								{...rest}
								overrides={buttonOverrides}
								onClick={() => {
									if (onButtonClick) {
										onButtonClick(inputValue);
									}
								}}
								size={size}
								type={type}
								theme="tertiary"
								shape="last"
								{...buttonProps}
								startEnhancer={<ArrowForward size={iconSize(size)} />}
							/>
						</Tooltip>
					</div>
				</Popover>
				<span ref={spanRef}></span>
				{enableContextMenu && (
					<DossierNumberContextMenu
						items={contextMenuItems}
						size={size}
						disabled={isError || isContextMenuButtonDisabled}
					/>
				)}
			</div>
		</FormControl>
	);
});
