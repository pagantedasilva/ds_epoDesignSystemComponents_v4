import { styled, StyletronComponent } from 'styletron-react';

export const ToolbarWrapper: StyletronComponent<any> = styled('div', {
    display: 'inline-flex',
    alignItems: 'center',
});

export const toolbarChildStyle = (size: string) => {
    return {
        marginRight:
            size === 'mini'
                ? 'var(--epods--toolbar-mini-child-margin)'
                : size === 'compact'
                    ? 'var(--epods--toolbar-compact-child-margin)'
                    : size === 'large'
                        ? 'var(--epods--toolbar-large-child-margin)'
                        : 'var(--epods--toolbar-default-child-margin)',
        // marginBottom: '8px',
    };
};
