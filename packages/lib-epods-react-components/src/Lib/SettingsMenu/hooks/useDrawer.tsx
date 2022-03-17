import { useState, useEffect, useRef } from 'react';
import { useKeyboardShortcut } from '../../KeyboardShortcuts/hooks/useKeyboardShortcut';

const useDrawer = () => {
    const [openDrawer, setOpenDrawer] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        !openDrawer && ref.current.focus();
    }, [openDrawer]);

    useKeyboardShortcut({
        id: 'A0',
        handler: () => {
            setOpenDrawer(true);
        },
    });

    useKeyboardShortcut({
        id: 'A1',
        handler: () => {
            setOpenDrawer(true);
        },
    });

    useKeyboardShortcut({
        id: 'A2',
        handler: () => {
            setOpenDrawer(true);
        },
    });

    useKeyboardShortcut({
        id: 'A3',
        handler: () => {
            setOpenDrawer(true);
        },
    });

    useKeyboardShortcut({
        id: 'A4',
        handler: () => {
            setOpenDrawer(true);
        },
    });

    useKeyboardShortcut({
        id: 'A5',
        handler: () => {
            setOpenDrawer(true);
        },
    });

    return {
        openDrawer,
        setOpenDrawer,
        ref,
    };
};

export default useDrawer;
