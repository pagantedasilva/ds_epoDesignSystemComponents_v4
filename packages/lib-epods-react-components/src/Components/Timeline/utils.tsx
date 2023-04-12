import React, { ReactNode } from 'react';

export function injectData(node: ReactNode, props: any) {
    return React.Children.map(node, child => {
        if (React.isValidElement(child)) {
            return React.cloneElement(child, props);
        }
        return child;
    });
}