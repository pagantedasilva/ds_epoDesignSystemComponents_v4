/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps, IOpenInterface } from './types';
import {
	textareaBaseStyle,
	InputContainerFocused,
	InputContainerError,
	InputContainerPositive,
	InputContainerResizable,
	textareaBaseFontStyle,
} from './styles';

const View = (props: IDummyProps & IOpenInterface) => {
	
	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	const { clearable = false, required = false, error = false, positive = false, overrides, ...rest } = props;

	const resizableOverrides = () => {
		if (props.resizable) {
			return {
				maxHeight: '300px',
				minHeight: '100px',
				minWidth: '300px',
				width: '100vw', // fill all available space up to parent max-width
				resize: 'both',
				boxShadow: 'none',
				border: '0',
				background: 'transparent',
			};
		}

		return {
			boxShadow: 'none',
			border: '0',
			background: 'transparent',
		};
	};

	return (
		<div className={props.spacing}>
			<Textarea
				clearable={clearable}
				required={required}
				error={error}
				positive={positive}
				{...rest}
				overrides={{
					Input: {
						props: {
							...dataProps,
							...dataAria,
							tabindex: props.tabindex || 0
						},
						style: () => {
							return {
								...(resizableOverrides() as any),
								...textareaBaseFontStyle(),
							};
						},
					},
					InputContainer: {
						style: ({ $isFocused, $error, $positive }) => {
							const focusCtrl = $isFocused ? InputContainerFocused : {};
							const errorCtrl = $error ? InputContainerError : {};
							const positiveCtrl = $positive ? InputContainerPositive : {};
							const resizable = props.resizable ? InputContainerResizable : {};
							return {
								...textareaBaseStyle(props),
								...errorCtrl,
								...positiveCtrl,
								...focusCtrl,
								...resizable,
							};
						},
					},
				}}
			/>
		</div>
	);
};

export default View;
