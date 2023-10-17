import React from 'react';
import { Button } from '../../../Components/Button';
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut';

const DemoApp = () => {
	const {
		trigger,
	  } = useKeyboardShortcut({
		id: 'TOGGLE_SHORTCUTS_DRAWER',
		disableDefault: false
	});

    return (
    <>
        <Button
            aria-label='anchor top'
            className='m-s'
            onClick={() => {
                trigger && trigger();
            }}
        >
            Open Shortcuts List
        </Button>
    </>)
}

export default DemoApp;