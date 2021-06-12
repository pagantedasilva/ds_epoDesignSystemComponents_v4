import React, { useState } from 'react';
/* // @ts-ignore
import SelectComponent from 'baseui/select/select-component';
// @ts-ignore
import MultiValue from "baseui/select/multi-value";
// @ts-ignore
import SingleValue from "baseui/select/value"; */
import { IDummyProps } from './types';
import { localeDropdown } from './i18n';
import { presets } from './presets';
import { overrides as customOverrides } from './overrides';
import { LocaleProvider, useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';
// import { Select } from 'baseui/select';

const SelectComponent = require('baseui/select/select-component').default;
const MultiValue = require('baseui/select/multi-value').default;
const SingleValue = require('baseui/select/value').default;

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const {
		error,
		backspaceRemoves = false,
		icon = 'search',
		labelKey = 'label',
		valueKey = 'id',
		positive = false,
		overrides,
		getOptionLabel,
	} = props;
	const [css, theme] = useStyletron();
	const [isExpanded, setIsExpanded] = useState<boolean>(!!props.startOpen);

	const containsNode = (parent: HTMLElement, child: HTMLElement) => {
		return child && parent && parent.contains(child);
	};

	React.useEffect(() => {
		const innerRef = ref?.current;

		if (innerRef) {
			innerRef.handleClickOutside = function(event: MouseEvent) {
				const target = event.composedPath()[0];
				if (innerRef.justSelected) {
					innerRef.justSelected = false;
					return;
				}
				if (containsNode(innerRef.dropdown.current, target as HTMLElement)) {
					return;
				}

				const isFocused = innerRef.state.isFocused || innerRef.state.isPseudoFocused;
				if (isFocused && !containsNode(innerRef.anchor.current, target as HTMLElement)) {
					innerRef.handleBlur(event);
				}
			};
		}
	}, []);

	const elementBefore = (props: any, option: any, item: any) => {
		if (props.itemBefore) {
			if (props.preset == 'multi') {
				return item == 'selected'
					? presets(option).multi.itemBefore.selected
					: presets(option).multi.itemBefore.default;
			}
			return item == 'selected' ? props.itemBefore.selected : props.itemBefore.default;
		}
	};

	const getLabel = ({ option }: any) => {
		const itemBefore =
			props.value && props.value.find((element: any) => element.id == option.id) ? (
				<span>{elementBefore(props, option, 'selected')}</span>
			) : (
				<span>{elementBefore(props, option, 'default')}</span>
			);

		return (
			<React.Fragment>
				<div style={{ display: 'flex', alignItems: 'center' }}>
					{itemBefore}
					<span>{option.before}</span>
					<span style={{ flex: '1 1 auto' }}>{option.label}</span>
					<span>{option.after}</span>
				</div>
			</React.Fragment>
		);
	};

	return (
		<LocaleProvider locale={localeDropdown(props)}>
			<SelectComponent
				{...props}
				ref={ref}
				valueComponent={props.multi ? MultiValue : SingleValue}
				error={error}
				onBlurResetsInput={false}
				backspaceRemoves={backspaceRemoves}
				getOptionLabel={getOptionLabel || getLabel}
				labelKey={labelKey}
				valueKey={valueKey}
				disabled={props.disabled || props.readOnly}
				onOpen={() => {
					setIsExpanded(true);
					props.onOpen && props.onOpen();
				}}
				onClose={() => {
					setIsExpanded(false);
					props.onClose && props.onClose();
				}}
				overrides={
					overrides
						? mergeOverrides(
								customOverrides(props, isExpanded, positive, icon, css) as any,
								overrides as any,
						  )
						: (customOverrides(props, isExpanded, positive, icon, css) as any)
				}
			/>
			{/*<Select*/}
			{/*	{...props}*/}
			{/*	error={error}*/}
			{/*	onBlurResetsInput={false}*/}
			{/*	backspaceRemoves={backspaceRemoves}*/}
			{/*	getOptionLabel={getOptionLabel || getLabel}*/}
			{/*	labelKey={labelKey}*/}
			{/*	valueKey={valueKey}*/}
			{/*	disabled={props.disabled || props.readOnly}*/}
			{/*	onOpen={() => {*/}
			{/*		setIsExpanded(true);*/}
			{/*		props.onOpen && props.onOpen();*/}
			{/*	}}*/}
			{/*	onClose={() => {*/}
			{/*		setIsExpanded(false);*/}
			{/*		props.onClose && props.onClose();*/}
			{/*	}}*/}
			{/*	overrides={overrides(props, isExpanded, positive, icon, css) as any}*/}
			{/*/>*/}
		</LocaleProvider>
	);
});
