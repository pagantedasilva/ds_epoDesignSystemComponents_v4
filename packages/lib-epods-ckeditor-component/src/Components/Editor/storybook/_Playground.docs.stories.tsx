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
	const [error, setError] = useState(false);

	useEffect(() => {
		setIsDarkTheme(args.isDarkTheme);
	}, [args.isDarkTheme]);
	useEffect(() => {
		setDisabled(args.disabled);
	}, [args.disabled]);
	useEffect(() => {
		setError(args.error);
	}, [args.error]);

	return (
		<>
			<div>----------------------------------Content TOP----------------------------------</div>
			<Editor
				{...args}
				disabled={disabled}
				isDarkTheme={isDarkTheme}
				error={error}
				maxHeight="300px"
				minHeight="200px"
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

export const DefaultEditor = args => {
	const spanRef = useRef(null);

	const [isDarkTheme, setIsDarkTheme] = useState(false);
	const [disabled, setDisabled] = useState(false);
	const [error, setError] = useState(false);

	useEffect(() => {
		setIsDarkTheme(args.isDarkTheme);
	}, [args.isDarkTheme]);
	useEffect(() => {
		setDisabled(args.disabled);
	}, [args.disabled]);
	useEffect(() => {
		setError(args.error);
	}, [args.error]);

	return (
		<>
			<div style={{ width: '500px' }}>
				<Editor
					{...args}
					disabled={disabled}
					isDarkTheme={isDarkTheme}
					error={error}
					editorConfiguration={{
						standardClauses: {
							standardClausesData: dataSC,
							dialogWrapperRef: spanRef,
						},
					}}
				></Editor>
			</div>

			<span ref={spanRef}></span>
		</>
	);
};
