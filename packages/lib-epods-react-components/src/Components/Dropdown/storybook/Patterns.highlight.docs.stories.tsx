import React, { useState } from 'react';
import { Dropdown } from '..';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
/**************************** */
import { useStyletron } from '../../../Themes';

export default {
    title: 'Forms/Dropdown/Patterns/WithHighlightedSearch',
    component: Dropdown,
    parameters: {
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            ),
        },
    },
};

const countries: { id: string; label: string; before?: string }[] = [
    { id: 'AF', label: 'Afghanistan' },
    { id: 'AL', label: 'Albania' },
    { id: 'DZ', label: 'Algeria' },
    { id: 'AM', label: 'Armenia' },
    { id: 'AR', label: 'Argentina' },
    { id: 'AU', label: 'Australia' },
    { id: 'AT', label: 'Austria' },
    { id: 'AZ', label: 'Azerbaijan' },
];

const options: { id: number; label: number }[] = [];
for (let i = 0; i < 100; i += 1) {
    options.push({
        id: i,
        label: i,
    });
}

export const WithHighlightedSearch = (args: ISmartProps) => {
    const [value, setValue] = useState<Value>([]);
    const [css] = useStyletron();

    return (
        <div style={{ width: '400px', height: '260px' }}>
            <Dropdown
                ControlContainerStyle={{ width: '200px' }}
                className={css({ width: '300px' })}
                id="epo-dropdown-97586"
                value={value}
                onChange={(params) => setValue(params.value)}
                options={countries.map(c => ({ ...c, before: `${c.id} - ` }))}
                highlightedSearch
                {...args}
            ></Dropdown>
        </div>
    );
};
