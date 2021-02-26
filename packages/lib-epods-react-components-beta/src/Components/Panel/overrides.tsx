import React from 'react';
import { StyletronComponent, styled } from 'styletron-react';
import { Icon } from '../Icon';

export const panelToggleIconOverrides = (status: any) => {
    const StyledIconOverrides: StyletronComponent<any> = styled('div', {
        position: 'absolute',
        left: '15px',
    });
    return {
        component: () => {
            return (
                <StyledIconOverrides>
                    <Icon icon={!status ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
                </StyledIconOverrides>
            );
        },
    };
};