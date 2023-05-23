import React, { useEffect, useRef } from 'react';
import doc from '../../lib/ckeditor';

const EDITOR_ID = 'editor';

export const EPOEditor = () => {
	const iframe = useRef<HTMLIFrameElement>(null);

	useEffect(() => {
		const contentWindow = iframe?.current?.contentWindow;

		// checking if the document is already created. If so, the document does not need to be created again
		if (contentWindow && !contentWindow.document.getElementById(EDITOR_ID)) {
			contentWindow.document.open();
			contentWindow.document.write(doc());
			contentWindow.document.close();
		}
	}, [iframe?.current?.contentWindow]);

	return <iframe title="Rich editor CKEditor, EpoEditor" height="400" width="100%" ref={iframe}></iframe>;
};
