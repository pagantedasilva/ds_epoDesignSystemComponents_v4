import React from 'react';
import { Editor } from '..';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

export default {
	title: 'Forms/Editor',
	component: Editor,
	// argTypes: argTypes,
	// args: {
	// 	story: 'prod',
	// },
	// parameters: {
	// 	...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	// },
};

export const PlaygroundLite = () => {
	const editorConfiguration = {
		toolbar: ['undo', 'redo', '|', 'heading', '|', 'bold', 'italic', '|', 'numberedList', 'bulletedList'],
	};
	return <Editor editor={ClassicEditor} data="<p>test</p>" editorConfiguration={editorConfiguration}></Editor>;
};
