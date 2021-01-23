import React from "react";
import { expandBorderStyles } from 'baseui/styles';
import { Button } from '../Button';

export const overrides = {
    Root: {
        style: ({ $theme }: any) => ({
            ...expandBorderStyles($theme.borders.border400),
            borderTopLeftRadius: $theme.borders.radius200,
            borderTopRightRadius: $theme.borders.radius200,
            borderBottomRightRadius: $theme.borders.radius200,
            borderBottomLeftRadius: $theme.borders.radius200,
            padding: $theme.sizing.scale400,
        }),
    },
    PrevButton: {
        component: ({ onClick }: any) => (
            <Button theme="secondary" onClick={onClick}>
                Prev
            </Button>
        ),
    },
    NextButton: {
        component: ({ onClick }: any) => (
            <Button theme="secondary" onClick={onClick}>
                Next
            </Button>
        ),
    },
    MaxLabel: {
        style: ({ $theme }: any) => ({
            ...$theme.typography.font300,
            marginRight: $theme.sizing.scale1000,
        }),
    },
    DropdownContainer: {
        style: () => ({
            backgroundColor: 'transparent',
        }),
    },
    Select: {
        props: {
            overrides: {
                ControlContainer: {
                    style: ({ $theme, $disabled, $isFocused, $isPseudoFocused, $error }: any) => ({
                        borderLeftColor: 'transparent',
                        borderRightColor: 'transparent',
                        borderTopColor: 'transparent',
                        borderBottomColor: 'transparent',
                        boxShadow: 'none',
                        backgroundColor: $disabled
                            ? $theme.colors.buttonDisabledFill
                            : $isFocused || $isPseudoFocused
                            ? $theme.colors.buttonSecondaryHover
                            : $error
                            ? $theme.colors.negative50
                            : $theme.colors.buttonSecondaryFill,
                    }),
                },
                SingleValue: {
                    style: ({ $theme }: any) => ({
                        position: 'relative',
                        paddingTop: '0',
                        paddingBottom: '0',
                        paddingLeft: $theme.sizing.scale200,
                        paddingRight: $theme.sizing.scale500,
                        color: $theme.colors.buttonTertiaryText,
                        ...$theme.typography.font350,
                    }),
                },
                SelectArrow: {
                    style: ({ $theme }: any) => ({
                        width: '24px',
                        height: '24px',
                        color: $theme.colors.buttonTertiaryText,
                    }),
                },
            },
        },
    },
}