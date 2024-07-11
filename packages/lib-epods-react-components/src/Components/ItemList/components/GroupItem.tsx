import React from 'react';
import { ItemWrapper, MainButtonOption } from './DeclarativeView';

export const GroupItem = ({ item, id, label, disabled, actions, subitems, mainButtonProps, index, parent, icon, ...rest }: any) => {

    return (
        <div>
            <div>
                <ItemWrapper
                    key={id}
                    {...rest}
                    className="d-flex align-items-center"
                >
                        <MainButtonOption
                            disabled={true}
                            icon={icon}
                            {...mainButtonProps}
                            isGroupLabel
                        >
                            <h5 className="my-0 text-primary">{label}</h5>
                        </MainButtonOption>
                </ItemWrapper>
            </div>
        </div>
    )
}