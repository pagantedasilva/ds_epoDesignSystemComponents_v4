import { StyleObject } from 'styletron-react';

export const gridContainerStyles = {
    maxWidth: '400px',
    display: 'grid',
    gridTemplateColumns: 'repeat(var(--col-count), 1fr)',
    gridGap: '10px',
    padding: '20px',
} as StyleObject;
