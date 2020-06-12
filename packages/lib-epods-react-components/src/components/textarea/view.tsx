import React, { useState } from 'react';
import { Textarea } from 'baseui/textarea';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';

const View = (props: IDummyProps) => {
	return (
		<ThemeProvider theme={Theme}>
			<Textarea
				value={props.value}
				onChange={props.onChange}
				placeholder={props.placeholder}
				clearable={props.clearable || false}
				required={props.required || false}
				error={props.error || false}
				positive={props.positive || false}
				overrides={{
					Input: {
						style: props.resizable
							? {
									maxHeight: '300px',
									minHeight: '100px',
									minWidth: '300px',
									width: '100vw', // fill all available space up to parent max-width
									resize: 'both',
							  }
							: {},
					},
					InputContainer: {
						style: props.resizable
							? {
									maxWidth: '100%',
									width: 'min-content',
							  }
							: {},
					},
				}}
			/>
		</ThemeProvider>
	);
};

export default View;
