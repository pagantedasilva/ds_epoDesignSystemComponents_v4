import { styled, StyletronComponent } from 'styletron-react';
import { borderRadius, borderColor, paddingSize, marginSize } from "../../../Utilities/utils/Theming";
import { ButtonGroup } from '../../Button-group';

export const NestedComponentWrapper: StyletronComponent<any> = styled('div', {
    backgroundColor: 'var(--epods--color-bg-heading)',
    ...borderRadius('var(--epods--border-radius)'),
    ...paddingSize('0', 'var(--epods--space-inset-s)', '0', 'var(--epods--space-inset-s)'),
    width: '200px',
});

export const StyledButtonGroup: StyletronComponent<any> = styled(ButtonGroup, {
    ...marginSize('var(--epods--space-inset-xs)', '0', 'var(--epods--space-inset-xs)', '0'),
    display: 'flex',
    flexDirection: 'column',
});

export const dropdownNestedButtonStyle = () => {
    return {
        justifyContent: 'start',
        ...borderRadius('var(--epods--border-radius)'),
        ...borderColor('var(--epods--color-border-light)'),
        height: 'var(--epods--toolbar-dropdown-button-height)',
        margin: '0 !important',
        width: '100%',
    };
};

export const dropdownNestedButtonIconStyle = () => {
    return {
        height: 'var(--epods--toolbar-dropdown-button-icon-size)',
        ...marginSize('0', 'var(--epods--space-inset-s)', '0', '0'),
    };
};
