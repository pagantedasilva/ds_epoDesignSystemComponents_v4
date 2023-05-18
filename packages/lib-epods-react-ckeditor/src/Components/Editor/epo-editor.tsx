import React from 'react';
import { useEffect, useRef } from 'react';

const EDITOR_ID = 'editor';

const html = `
<html>
<head>
<!--    <script src="https://cdn.ckeditor.com/ckeditor5/35.2.1/classic/ckeditor.js"></script>-->
    <script src="/editors/ckeditor.js"></script>
</head>
<body>
<h1>Classic editor</h1>
<div id="editor">
    <p>This is some sample content.</p>
</div>
<script>
    CKSource
        .create( document.querySelector( '#${EDITOR_ID}' ) )
</script>
</body>
</html>
`;
export function EPOEditor() {
	const iframe: any = useRef('iframe');

	useEffect(() => {
		const contentWindow = iframe?.current?.contentWindow;

		// checking if the document is already created. If so, the document does not need to be created again
		if (contentWindow && !contentWindow.document.getElementById(EDITOR_ID)) {
			contentWindow.document.open();
			contentWindow.document.write(html);
			contentWindow.document.close();
		}
	}, [iframe.current.contentWindow]);

	return <iframe title="Rich editor CKEditor, EpoEditor" height="400" width="100%" ref={iframe}></iframe>;
}
