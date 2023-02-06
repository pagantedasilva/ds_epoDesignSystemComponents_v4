import { StyleObject } from 'styletron-react';

export const gridStyles = {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent calc(var(--grid-size) - 1px),#ddd calc(var(--grid-size) - 1px),#ddd var(--grid-size)), repeating-linear-gradient(-90deg,transparent,transparent calc(var(--grid-size) - 1px),#ddd calc(var(--grid-size) - 1px),#ddd var(--grid-size))',
    backgroundSize: 'var(--grid-size) var(--grid-size)',
    zIndex: '-1',
    pointerEvents: 'none'
} as StyleObject;
