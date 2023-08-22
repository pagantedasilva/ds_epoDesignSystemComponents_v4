import React, { useEffect, useRef, useState } from 'react';
import { dataSC } from '../../../../../lib-epods-react-components/src/Components/Plugins/MockData';
import { Editor } from '../index';
import { argTypes } from './config/argTypes';

export default {
	title: 'Forms/Editor',
	component: Editor,
	argTypes: argTypes,
};

export const PlaygroundLite = args => {
	const spanRef = useRef(null);
	const [isDarkTheme, setIsDarkTheme] = useState(false);
	const [disabled, setDisabled] = useState(false);
	useEffect(() => {
		setIsDarkTheme(args.isDarkTheme);
	}, [args.isDarkTheme]);
	useEffect(() => {
		setDisabled(args.disabled);
	}, [args.disabled]);

	return (
		<>
			<div>----------------------------------Content TOP----------------------------------</div>
			<Editor
				{...args}
				disabled={disabled}
				isDarkTheme={isDarkTheme}
				editorConfiguration={{
					toolbar: { shouldNotGroupWhenFull: false },
					standardClauses: {
						standardClausesData: dataSC,
						dialogWrapperRef: spanRef,
					},
				}}
			></Editor>
			<span ref={spanRef}></span>
			<div>----------------------------------Content BOTTOM----------------------------------</div>
		</>
	);
};
