import React from 'react';
import { ChildItem } from './ChildItem';
import { ParentItem } from './ParentItem';
import { GroupItem } from './GroupItem';

export const Item = ({isParent, ...props}: any) => {
    if (props.id) {
        if (isParent) {
            return (
            <>
            {props.addSeparator && <hr className="mx-s2" />}
            <ParentItem {...props} />
            </>)
        }
        return (
            <>
            {props.addSeparator && <hr className="mx-s2" />}
            <ChildItem {...props} />
            </>)
    } else {
        return (
            <>
            {props.addSeparator && <hr className="mx-s" />}
            <GroupItem {...props} />
            </>)
    }
}