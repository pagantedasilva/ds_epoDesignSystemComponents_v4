import { useEffect, useRef } from 'react';

function useOnClickOutside(onClickOutside?: () => void | undefined) {
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            const localRef: any = ref.current;

            if (localRef && !localRef.contains(event.target)) {
                onClickOutside && onClickOutside();
            }
        };
        document.addEventListener('click', handleClickOutside, true);

        return () => {
            document.removeEventListener('click', handleClickOutside, true);
        };
    }, [onClickOutside]);

    return { ref };
}

export default useOnClickOutside;