import React, { useState, useEffect } from 'react';
import { OnChangeParams } from 'baseui/select';

import { ISmartProps, ISmartState } from './types';
import View from './view';
import { FirstArgument } from '../utils/types/Misc';
import { withPermissions, withStyletron } from '../hoc';

export const EpoDossierInput = (props: ISmartProps) => {
	const { onChange, onInputChange, onBlur, onFocus, keepSelected = false } = props;

	const [value, setValue] = useState<ISmartState['value']>([]);
	const [searchText, setSearchText] = useState<ISmartState['searchText']>('');
	const [isValidFormat, setIsValidFormat] = useState<ISmartState['isValidFormat']>(false);
	const [options, setOptions] = useState<ISmartState['options']>([]);
	const [lazyOptions, setLazyOptions] = useState<ISmartState['options']>([]);
	const [isBlurred, setBlurred] = useState<ISmartState['isBlurred']>(false);
	const [requiredError, setRequiredError] = useState<ISmartState['requiredError']>(false);

	/**
	 * Internal method for updating the list of recent selected options
	 * - Add on topof the array the latest opened dossier
	 * - If this option was on the list, that one is deleted
	 * - Limit the results to 5 options
	 * @param item
	 */
	const updateLastest = (item: any) => {
		let array: ISmartState['options'] = [];
		options.forEach((value: any) => {
			value.label != item.label && array.push(value);
		});
		array = [item, ...array].slice(0, 5);
		setOptions(array);
	};

	/**
	 * Method for testing regexpr
	 * @param searchText
	 */
	const isFormatValid = (searchText: string) => {
		// TODO: export pattern as a property
		const result = /([A-Z0-9])\w+(\.[A-Z])?/g.test(searchText);
		return result;
	};

	/**
	 * React life cicle
	 * - Check if required and manipulated to show error status
	 * - TODO: are the status necessaries for this component?
	 */
	useEffect(() => {
		// Required error control
		if (isBlurred) {
			if (props.required) {
				if (value?.length == 0) {
					setRequiredError(true);
				}
			}
		}
		// Format error control
		const isValid = isFormatValid(searchText); // || isFormatValid(((value && value.length && value[0].label) as string) || '');
		setIsValidFormat(isValid);
		// Lazy options
		if (props?.lazyOptions && props?.lazyOptions.length > 0) {
			setLazyOptions(props.lazyOptions);
		}
	}, [value, searchText, isBlurred, props]);

	/**
	 * Triggered when an options is selected or the dossier input is cleaned
	 * @param params
	 */
	const onChangeHandler: ISmartProps['onChange'] = (params: FirstArgument<ISmartProps['onChange']>) => {
		const text = params.value && params.value.length ? params.value[0].label : '';
		const isValid = isFormatValid(text as string);
		setValue([...params.value]);
		setSearchText(text as string);
		text && isValid && updateLastest({ label: text, id: text });
		setLazyOptions([]);

		if (isValid && onChange) onChange(params);
		!keepSelected && setValue([]);
	};

	/**
	 * On input change: keypress, ...
	 * @param event
	 */
	const onInputChangeHandler: ISmartProps['onInputChange'] = (event: React.FormEvent<HTMLInputElement>) => {
		const text = event.currentTarget.value;
		setSearchText(text);
		if (onInputChange) onInputChange(event);
	};

	/**
	 * On click on "Open" button
	 */
	const onOpenClickHandler = () => {
		const params: OnChangeParams = {
			value: [{ id: searchText, label: searchText, isCreatable: true }],
			option: { id: searchText, label: searchText, isCreatable: true },
			type: 'select',
		};
		onChangeHandler(params);
	};

	/**
	 * Manage when the select has been manipulated to have control of the status
	 * - Used for set error if required
	 * @param event
	 */
	const onBlurHandler: ISmartProps['onBlur'] = (event: FirstArgument<HTMLInputElement | ISmartProps['onBlur']>) => {
		setBlurred(true);
		if (onBlur) onBlur(event);
	};

	return (
		<View
			{...props}
			value={value}
			options={{
				__ungrouped: [],
				'Last opened dossiers': options, // TODO: use i18n.tsx
				'Search dossier': lazyOptions, // TODO: use i18n.tsx
			}}
			onBlur={onBlurHandler}
			onFocus={(event: any) => {
				setIsValidFormat(false); // Force disable button
				onFocus && onFocus(event);
			}}
			maxDropdownHeight="350px"
			onChange={onChangeHandler}
			onInputChange={onInputChangeHandler}
			error={requiredError || props.error}
			isValidFormat={isValidFormat || requiredError || props.error}
			onOpenClickHandler={onOpenClickHandler}
		/>
	);
};

export const DossierInput = withPermissions(EpoDossierInput);
export const StDossierInput = withStyletron(DossierInput);
