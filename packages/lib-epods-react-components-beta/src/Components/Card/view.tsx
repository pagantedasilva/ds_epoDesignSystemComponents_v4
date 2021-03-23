import React from 'react';

import {IDummyProps} from './types';
import {Card} from 'baseui/card'
import {styled} from "../../Themes";

import {overrides} from './overrides';

export const View = (props: IDummyProps) => {
    const CardComponent = () => {
        return (
            <Card {...props} overrides={overrides(props)}>
                {props.children}
            </Card>
        );
    };

    return <CardComponent/>;
};

export const CardFooter = styled('div', ({ $theme }: any) => {
    return {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: $theme.dialog.footerMargin,
        width: '100%',
    };
});
