import React, { useState, useEffect, useRef, useImperativeHandle } from 'react';

import { PLACEMENT } from 'baseui/popover';
const Highlighter = require('react-highlight-words');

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
import { containerStyleBySize, cssStyleBySize, iconSize, itemFileNumberInputStyling, popoverStylesBySize } from './styles';
import FileNumberInputContextMenu from './Components/FileNumberInputContextMenu';

/**
 * Behaviour:
 * 
 * List is open onFocus, onChange, onClick (case of error state) or using Arrow up/down  
 * The cursor has to stay always in the input
 * The highlight item is not always done (see below)
 * 	- no highliht (-1) when there is an empty string
 *  - highlight is done when there is a match and an input value 
 *  - Arrow down will highlight the 1st item of the list then another key down move down
 * Filtering (ON/OFF) is not always activ (filter the items list based on input match)
 *  - Enabled (ON) on copy/paste action (see noOftypings variable)
 * 	- Enabled (ON) on 1st typing in input
 * 	- Disabled (OFF) when any of onListClose, onItemSelect, onInputSelect is called
 * Elements are bold depending on the input match. No bold is applied if the input is empty
 * 
 */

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
	/**
	 * Necessary for bold string
	 * Request: Don't bold while arrow down/up is pressed
	 */
	const [typedString, setTypedString] = useState('');
	/**
	 * Used for filtered dossiers
	 */
	const [filteredDossiers, setFilteredDossiers] = useState(initialDossiers);
	/**
	 * Used for highligting ther index in the list. 
	 * It is not always applied based on match
	 */
	const [highlightedIndex, setHighlightedIndex] = useState(-1);
	/**
	 * Used to fill the input when
	 * 	- on click outisde is clicked
	 * 	- Esc key is done
	 */
	const [previousValue, setPreviousValue] = useState('');
	const [isContextMenuButtonDisabled, setIsContextMenuButtonDisabled] = useState(!!errorMessage);
	/**
	 * Used to avoid useEffect and to restore the list once the dossier is loaded
	 */
	const [previousDossiers, setPreviousDossiers] = useState<string[]>([]);
	/**
	 * Used to id there a copy/paste action
	 */
	const [noOfTyping, setNoOfTyping] = useState(0);

	const [isError, setIsError] = useState(!!errorMessage);
	const [previousErrorMessage, setPreviousErrorMessage] = useState(errorMessage || '');
	const [previousDefaultValue, setPreviousDefaultValue] = useState(defaultValue);

	const [isFilteringOn, setIsFilteringOn] = useState(false);

	const spanRef = useRef<any>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);

	/**
	 * All these for props changes
	 */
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

	const updateInputValue = (value) => {
		setInputValue(value);
	}

	/**
	 * Used for updating the value from parent component 
	 * (e.g. loading backend call is done and input has to be reset)
	 */
	useImperativeHandle(ref, () => ({
		updateInputValue
	}));

	useEffect(() => {
		if (isError || autofocus) {
			inputRef.current?.focus();
			setInputFocused(true);
		}
	}, [isError, autofocus])

	const containerFocusStyle = isInputFocused ?
		{
			...focusRingOutline,
			...borderRadius('var(--epods--border-radius)'),
		} : {};

	const rightCaptionAlignment = isErrorRightAligned ? {
		right: '0px'
	} : {};

	const filterData = (byBalue) => {
		/**
		 * The filtering is applied when: 
		 * - more than one characters is typed
		 * - copy/paste action is done - filtering is off when you paste smth in the input
		 */
		if (isFilteringOn || noOfTyping === 0) {
			const newfilteredDossiers = dossiers.filter(dossier => dossier.toUpperCase().includes(byBalue.toUpperCase()));
			setFilteredDossiers(newfilteredDossiers);
			if (newfilteredDossiers.length <= 0) {
				setIsListOpen(false);
			}
		} else {
			setFilteredDossiers(initialDossiers);
		}
	}

	const openListAndHighlightTheItem = () => {
		/**
		 * Open the list
		 * Highlight the match item if input has data or not
		 */
		if (!isListOpen) {
			setIsListOpen(() => {
				if (!inputValue) {
					if (dossiers.length <= 0) {
						return false;
					}
					setHighlightedIndex(-1);
				} else {
					const hindex = dossiers.findIndex(dossier => dossier.toUpperCase().includes(inputValue.toUpperCase()));
					setHighlightedIndex(hindex);
				}
				return true;
			});
		}
	}

	const onInputEnterKeyDownEvent = () => {
		if (inputValue && onInputSelect) {
			onInputSelect(inputValue);
			inputRef.current?.blur();
			setInputFocused(false);
			setIsFilteringOn(false);
			setTypedString('');
			setNoOfTyping(0);
		}
	}

	return <div>Header next</div>
});