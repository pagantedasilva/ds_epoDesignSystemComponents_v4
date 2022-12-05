import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown } from '..';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
    title: 'Drupal/Forms/Dropdown/CustomSelectedItemList',
    component: Dropdown,
    parameters: {
		epo: 'drupal-playground',
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            ),
            source: {
                type: 'code',
                code: `export const CustomWidthItemList = (args: ISmartProps) => {
                    const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
                    const [css] = useStyletron();
                
                    return (
                        <div style={{ width: '400px', height: '260px' }}>
                            <FormControl
                                caption="Optional help text"
                                label={
                                    <>
                                        Dropdown example <span className="regular">(optional)</span>
                                    </>
                                }
                            >
                                <Dropdown
                                    id="epo-dropdown-97586"
                                    value={value}
                                    onChange={params => setValue(params.value)}
                                    options={[
                                        { label: 'AntiqueWhite', id: '#FAEBD7' },
                                        { label: 'Aqua', id: '#00FFFF' },
                                        { label: 'Aquamarine', id: '#7FFFD4' },
                                        { label: 'Azure', id: '#F0FFFF' },
                                        { label: 'Beige', id: '#F5F5DC' },
                                    ]}
                                ></Dropdown>
                            </FormControl>
                        </div>
                    );
                };`
            }
        },
    },
};

export const Example = (args: ISmartProps) => {
    const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

    return (
        <div style={{ width: '400px', height: '260px' }}>
            <FormControl
                caption="Optional help text"
                label={
                    <>
                        Dropdown example <span className="regular">(optional)</span>
                    </>
                }
            >
                <Dropdown
                    ControlContainerStyle={{ width: '200px' }}
                    id="epo-dropdown-97586"
                    value={value}
                    onChange={params => setValue(params.value)}
                    options={[
                        { label: 'AntiqueWhite', id: '#FAEBD7' },
                        { label: 'Aqua', id: '#00FFFF' },
                        { label: 'Aquamarine', id: '#7FFFD4' },
                        { label: 'Azure', id: '#F0FFFF' },
                        { label: 'Beige', id: '#F5F5DC' },
                    ]}
                ></Dropdown>
            </FormControl>
        </div>
    );
};