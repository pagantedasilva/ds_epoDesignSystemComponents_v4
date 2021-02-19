import React from 'react';
import {
	CheckboxCheckmark,
	CheckboxCustomIcon,
	CheckboxIcon,
	CheckboxInput,
	CheckboxLabel,
	CheckboxRoot,
} from './styles';

export const overrides = (props: any, dataAria: any, dataProps: any) => {
    return {
        Root: {
            style: ({ $theme }: any) => {
                return CheckboxRoot($theme, props);
            },
            props: {
                className: props.className,
                ...dataProps,
                'data-epo': 'epo-checkbox',
                key: props.HtmlKey,
                ref: props.HtmlRef,
                title: props.HtmlTitle,
                id: props.id,
            },
        },
        Label: {
            style: ({ $theme, $disabled }: any) => {
                return CheckboxLabel($theme, $disabled);
            },
        },
        Checkmark: {
            component: props.checkmarkIcon
                ? ({ $isFocused, $disabled, $checked }: any) => {
                        return (
                            //TODO: find a way of using:
                            // - theme.checkbox.tickIconFont
                            <CheckboxCustomIcon
                                isFocused={$isFocused}
                                disabled={$disabled}
                                className={'material-icons'}
                                checkmarkIconActive={props.checkmarkIconActive}
                                checked={$checked}
                            >
                                {props.checkmarkIcon}
                            </CheckboxCustomIcon>
                        );
                  }
                : undefined,
            style: ({
                $theme,
                $isFocused,
                $isHovered,
                $isActive,
                $disabled,
                $checked,
                $isIndeterminate,
            }: any) => {
                return CheckboxCheckmark(
                    $theme,
                    $isFocused,
                    $isHovered,
                    $isActive,
                    $disabled,
                    $checked,
                    $isIndeterminate,
                    props,
                );
            },
            props: {							
                ...dataAria,
                name: props.name,
                tabIndex: props.tabIndex,
                children: (
                    //TODO: find a way of using:
                    // - theme.checkbox.tickIconFont (you need to put a const inside className "css(ConstName())")
                    <CheckboxIcon className={"material-icons"}>
                        {props.checked ? 'checked' : props.isIndeterminate ? 'remove' : null}
                    </CheckboxIcon>
                ),
            },
        },
        Input: {
            style: ({ $theme }: any) => {
                return CheckboxInput($theme);
            },
            props: {
                tabIndex: props.tabIndex || 0,
                role: props.role,
            },
        },
    }
}