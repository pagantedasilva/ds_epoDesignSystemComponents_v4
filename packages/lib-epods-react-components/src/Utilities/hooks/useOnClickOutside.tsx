import { useEffect, useRef } from 'react';

/**
 * The hook manges onClick outside
 * @param onClickOutside 
 * @param exceptElementsWithDataEpo - when you want to except onClickOutside (recursive lists - see the component)
 * @returns 
 */
function useOnClickOutside(onClickOutside?: () => void | undefined, exceptElementsWithDataEpo?: { epoDataAttribute: string, epoDataAttributeValue: string }) {
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            const localRef: any = ref.current;
            const target = event.target as HTMLElement;

            if (localRef && !localRef.contains(event.target)) {
                if (exceptElementsWithDataEpo && target.getAttribute(exceptElementsWithDataEpo.epoDataAttribute) === exceptElementsWithDataEpo.epoDataAttributeValue) {
                    console.log('exception');
                    return;
                }

                console.log('closing the list');
                onClickOutside && onClickOutside();
            }
        };
        document.addEventListener('click', handleClickOutside, true);

        return () => {
            document.removeEventListener('click', handleClickOutside, true);
        };
    }, [exceptElementsWithDataEpo, onClickOutside]);

    return { ref };
}

export default useOnClickOutside;