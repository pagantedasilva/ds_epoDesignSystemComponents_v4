import React from 'react';

export function useToggleDropdownButton() {
    const [isOpen, setIsOpen] = React.useState(false);

    return {
        isOpen,
        bind: {
            onClick: () => setIsOpen(!isOpen),
        },
    };
}

export function useResizeObserver(ref: React.RefObject<HTMLElement>) {
    const [width, setWidth] = React.useState(
        ref.current
            ? ref.current.clientWidth
            : window
                ? window.innerWidth
                : 0,
    );

    function handleWidth() {
        if (ref.current) {
            setWidth(ref.current.clientWidth);
        }
    }

    // @ts-ignore
    React.useLayoutEffect(() => {
        const resizeObserver = new ResizeObserver(handleWidth);
        if (ref.current) {
            resizeObserver.observe(ref.current);
        }
        return () => {
            if (ref.current) {
                resizeObserver.unobserve(ref.current);
            }
        };
    }, [ref]);

    return width;
}