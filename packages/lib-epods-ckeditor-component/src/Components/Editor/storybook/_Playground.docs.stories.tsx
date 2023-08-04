import React, { useRef, useEffect, useState } from 'react';
import { Editor } from '../index';
import { dataSC } from '../../../../../lib-epods-react-components/src/Components/Plugins/MockData';
export default {
	title: 'Forms/Editor',
	component: Editor,
};

export const PlaygroundLite = () => {
	const spanRef = useRef(null);
	const [isDarkTheme, setIsDarkTheme] = useState(false);
	return (
		<>
			<div>----------------------------------Content TOP----------------------------------</div>
			<button
				onClick={() => {
					setIsDarkTheme(isDarkTheme => !isDarkTheme);
				}}
			>
				Change Theme
			</button>
			<Editor
				data="Initial test data"
				isDarkTheme={isDarkTheme}
				editorConfiguration={{
					toolbar: [
						'undo',
						'redo',
						'bold',
						'italic',
						'underline',
						'bulletedList',
						'numberedList',
						'standardClauses',
					],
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
