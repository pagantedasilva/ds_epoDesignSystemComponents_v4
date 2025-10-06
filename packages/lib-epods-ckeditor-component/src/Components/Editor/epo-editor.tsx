import React, { useEffect, useRef, useState } from 'react';
import { applyStyles } from './utils/helpers';

import doc from './lib/ckeditor';

const EDITOR_ID = 'editor';
const EDITOR_LOCK = 'EPO Lock editor';

export const EPOEditor = ({
  editorConfiguration = {},
  data = '',
  disabled = false,
  onReady = (editor) => {},
  onChange = (event, editor) => {},
  onFocus = (event, editor) => {},
  onBlur = (event, editor) => {},
  onError = (error, errorDetails) => {},
  isDarkTheme = false,
  maxHeight = '225px',
  minHeight = '225px',
  error = false,
}) => {
  const iframe = useRef<HTMLIFrameElement>(null);
  const [editor, setEditor] = useState<any>(null);
  const onEditorReady = (editorObj) => {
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
        EDITOR_LOCK
      );
      contentWindow.resizeIframe(iframe?.current, minHeight, maxHeight);
    }
  }, [iframe?.current?.contentWindow]);

  useEffect(() => {
    const contentWindow: any = iframe?.current?.contentWindow;
    if (contentWindow?.document.getElementById(EDITOR_ID)) {
      contentWindow?.themeChange(isDarkTheme, iframe.current);
    }
  }, [iframe?.current?.contentWindow, isDarkTheme]);

  //this hook is aim to limit height of plugins dropdowns not bigger than height of editor itseft
  useEffect(() => {
    const contentWindow: any = iframe?.current?.contentWindow;

    if (!contentWindow?.document.getElementById(EDITOR_ID)) return;

    const document = contentWindow.document;

    const dropdowns = document.querySelectorAll('.ck-dropdown__panel');
    dropdowns.forEach((el: HTMLElement) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.maxHeight = minHeight;
      htmlEl.style.overflow = 'auto';
    });

    const toolbar = document.querySelector('.ck-toolbar');

    if (!toolbar) return;

    const observer = new MutationObserver(() => {
      applyStyles(document, dropdowns, minHeight);
    });

    observer.observe(toolbar, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [iframe?.current?.contentWindow, minHeight]);

  useEffect(() => {
    const contentWindow: any = iframe?.current?.contentWindow;
    if (contentWindow?.document.getElementById(EDITOR_ID)) {
      const textArea = iframe?.current?.contentWindow?.document.getElementsByClassName('ck-editor__main')[0];
      textArea?.classList.toggle('error', error);
    }
  }, [iframe?.current?.contentWindow, error]);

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

  return <iframe title="Rich editor CKEditor, EpoEditor" style={{ border: 'none' }} width="100%" ref={iframe}></iframe>;
};
