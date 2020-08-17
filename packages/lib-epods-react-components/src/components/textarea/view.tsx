/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps } from './types';
import { textareaBaseStyle, InputContainerFocused, InputContainerError, InputContainerPositive, InputContainerResizable } from './styles';

interface IOpenInterface {
	[index: string]: any;
}

const View = (props: IDummyProps & IOpenInterface) => {
	const dataProps = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});

	const { clearable = false, required = false, error = false, positive = false, overrides, ...rest } = props;

	return (
		<Textarea
			clearable={clearable}
			required={required}
			error={error}
			positive={positive}
			{...rest}
			overrides={{
				Input: {
					props: dataProps,
					style: props.resizable
						? {
								maxHeight: '300px',
								minHeight: '100px',
								minWidth: '300px',
								width: '100vw', // fill all available space up to parent max-width
								resize: 'both',
								boxShadow: 'none',
								border: '0',
								background: 'transparent',
						  }
						: {
								boxShadow: 'none',
								border: '0',
								background: 'transparent',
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
	);
};

export default View;
