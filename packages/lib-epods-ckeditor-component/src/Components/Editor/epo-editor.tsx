import React, { useEffect, useRef, useState } from 'react';
import doc from './lib/ckeditor';

const EDITOR_ID = 'editor';
const EDITOR_LOCK = 'EPO Lock editor';

export const EPOEditor = ({
	editorConfiguration = {},
	data = '',
	disabled = false,
	onReady = editor => {},
	onChange = (event, editor) => {},
	onFocus = (event, editor) => {},
	onBlur = (event, editor) => {},
	onError = (error, errorDetails) => {},
	isDarkTheme = false,
}) => {
	const iframe = useRef<HTMLIFrameElement>(null);
	const [editor, setEditor] = useState<any>(null);
	const onEditorReady = editorObj => {
		setEditor(editorObj);
		onReady(editorObj);
	};
	useEffect(() => {
		const contentWindow: any = iframe?.current?.contentWindow;
		// checking if the document is already created. If so, the document does not need to be created again
		if (contentWindow && !contentWindow.document.getElementById(EDITOR_ID)) {
			contentWindow.document.open();
			contentWindow.document.write(doc());
			contentWindow.document.close();
			contentWindow.init(
				editorConfiguration,
				data,
				onEditorReady,
				onChange,
				onFocus,
				onBlur,
				onError,
				disabled,
				EDITOR_LOCK,
			);
			contentWindow.resizeIframe(iframe?.current);
		}
	}, [iframe?.current?.contentWindow]);

	useEffect(() => {
		const contentWindow: any = iframe?.current?.contentWindow;
		if (contentWindow?.document.getElementById(EDITOR_ID)) {
			contentWindow && contentWindow.themeChange && contentWindow.themeChange(isDarkTheme, iframe.current);
		}
	}, [iframe?.current?.contentWindow, isDarkTheme]);

	useEffect(() => {
		if (!editor) {
			return;
		}
		if (disabled) {
			editor.enableReadOnlyMode(EDITOR_LOCK);
		} else {
			editor.disableReadOnlyMode(EDITOR_LOCK);
		}
	}, [disabled]);

	return (
		<iframe title="Rich editor CKEditor, EpoEditor" style={{ border: 'none' }} width="100%" ref={iframe}></iframe>
	);
};
