import { CKEditor } from '@ckeditor/ckeditor5-react';
import React, { useRef } from 'react';
import { Editor } from '../../../../../lib-epods-ckeditor-build';
import { argTypes } from './config/argTypes';
import { dataSC } from '../../Plugins/MockData';

export default {
  title: 'Forms/Editor/Testing',
  component: Editor,
  argTypes: argTypes,
};

export const StyleTesting = (args) => {
  const editorConfiguration = {
    toolbar: {
      items: [
        'standardClauses',
        'undo',
        'redo',
        '|',
        'heading',
        'fontFamily',
        'fontSize',
        '|',
        'removeFormat',
        'bold',
        'italic',
        'underline',
        'strikethrough',
        'fontColor',
        'fontBackgroundColor',
        'subscript',
        'superscript',
        'highlight',
        'link',
        'bulletedList',
        'numberedList',
        '|',
        'outdent',
        'indent',
        'alignment',
        '|',
        'todoList',
        'horizontalLine',
        'imageUpload',
        'blockQuote',
        'insertTable',
        'pageBreak',
        'mediaEmbed',
        'specialCharacters',
        '|',
        'sourceEditing',
        'code',
        'codeBlock',
        '|',
        'findAndReplace',
      ],
    },
    standardClauses: {
      standardClausesData: dataSC,
      isRichVersion: true,
    },
    language: 'en-gb',
    image: {
      toolbar: [
        'imageTextAlternative',
        'toggleImageCaption',
        'imageStyle:inline',
        'imageStyle:block',
        'imageStyle:side',
        'linkImage',
      ],
    },
    table: {
      contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells', 'tableCellProperties', 'tableProperties'],
    },
  };

  return (
    <>
      <div data-epo={`epo-editor`}>
        <CKEditor
          editor={Editor}
          config={editorConfiguration}
          data="<p>Hello from CKEditor&nbsp;5!</p>"
          onReady={(editor) => {
            // You can store the "editor" and use when it is needed.
            console.log('Editor is ready to use!', editor);
          }}
          onChange={(event, editor) => {
            const data = editor.getData();
            console.log({ event, editor, data });
          }}
          onBlur={(event, editor) => {
            console.log('Blur.', editor);
          }}
          onFocus={(event, editor) => {
            console.log('Focus.', editor);
          }}
        />
      </div>
    </>
  );
};
