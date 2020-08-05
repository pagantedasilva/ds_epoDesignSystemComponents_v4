/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { Textarea } from 'baseui/textarea';
import { IDummyProps } from './types';
import { textareaBaseStyle, textareaSizes } from './styles';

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
						const focusCtrl = $isFocused
							? {
									boxShadow: '0 0 0 1px var(--epods--color-signal-info) inset',
									borderTopRightRadius: '4px',
									borderBottomRightRadius: '4px',
									borderTopLeftRadius: '4px',
									borderBottomLeftRadius: '4px',
									borderColor: 'var(--epods--color-signal-info)', //borderBottomWidth: "0px", borderLeftWidth: "0px", borderRightWidth: "0px"
							  }
							: {};
						const errorCtrl = $error
							? {
									backgroundColor: 'var(--epods--color-signal-error-background)',
									boxShadow: '0 0 0 1px var(--epods--color-signal-error) inset',
									borderTopRightRadius: '4px',
									borderBottomRightRadius: '4px',
									borderTopLeftRadius: '4px',
									borderBottomLeftRadius: '4px',
									borderWidth: '1px',
									borderStyle: 'solid',
									borderTopColor: 'var(--epods--color-signal-error)',
									borderBottomColor: 'var(--epods--color-signal-error)',
									borderLeftColor: 'var(--epods--color-signal-error)',
									borderRightColor: 'var(--epods--color-signal-error)',
									':hover': {
										backgroundColor: 'rgba(221, 101, 75, 0.15)',
									},
							  }
							: {};
						const positiveCtrl = $positive
							? {
									backgroundColor: 'var(--epods--color-signal-success-background)',
									boxShadow: '0 0 0 1px var(--epods--color-signal-success) inset',
									borderTopRightRadius: '4px',
									borderBottomRightRadius: '4px',
									borderTopLeftRadius: '4px',
									borderBottomLeftRadius: '4px',
									borderColor: 'var(--epods--color-signal-success)',
							  }
							: {};
						const resizable = props.resizable ? { maxWidth: '100%', width: 'min-content' } : {};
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
