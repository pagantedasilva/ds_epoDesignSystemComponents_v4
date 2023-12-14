import React, { useEffect, useRef, useState } from 'react';
import { dataSC } from '../../../../../lib-epods-react-components/src/Components/Plugins/MockData';
import { Editor } from '../index';
import { argTypes } from './config/argTypes';
import { Decorator } from '../../../../../lib-epods-react-components/src/Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';

export default {
	title: 'Forms/Editor',
	component: Editor,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, argTypes),
		design: {
			type: "figma",
			url: "https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0.1-Button?node-id=558-39021&t=eeCcsiZ8NaY193P8-0" // <-- paste here!
		}
	},
};

export const PlaygroundLite = args => {
	/* 	const spanRef = useRef(null);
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
	
	export const DefaultEditor = args => { */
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
