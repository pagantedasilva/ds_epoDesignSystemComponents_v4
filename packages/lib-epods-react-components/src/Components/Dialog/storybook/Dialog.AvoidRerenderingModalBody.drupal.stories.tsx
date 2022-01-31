import React, { useState } from 'react';
import { Dialog, IPropTypes } from './DialogDoc';
import { Button } from '../../Button';
import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';

export default {
    title: 'Drupal/Overlays/Dialog/AvoidRerenderingModal',
    component: Dialog,
    parameters: {
        docs: {
            page: () => (
                <div className="docstable">
                    <style>{playgroundStyles}</style>
                    <Primary />
                </div>
            ),
            source: {
                type: 'code',
                code: `const AvoidRerenderingModalBody = ({ onSave }) => {
                    const options = [
                        { label: 'AntiqueWhite', id: '#FAEBD7' },
                        { label: 'Aqua', id: '#00FFFF' },
                        { label: 'Aquamarine', id: '#7FFFD4' },
                        { label: 'Azure', id: '#F0FFFF' },
                        { label: 'Beige', id: '#F5F5DC' },
                    ];
                
                    const [value, setValue] = React.useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
                
                    return (
                        <Dropdown
                            id="epo-dropdown-97586"
                            value={value}
                            onChange={params => {
                                setValue(params.value);
                                onSave(params.value);
                            }}
                            options={options}
                            className="mt-m mb-m"
                        />
                    );
                };
                
                export const HowToAvoidDialogRerendering = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
                    const [isOpen, setIsOpen] = useState(true);
                
                    const onSave = data => {
                        console.log('Saved data', data);
                    };
                
                    const onClose = () => setIsOpen(false);
                
                    return (
                        <>
                            <Button onClick={() => setIsOpen(true)}>Open the dialog</Button>
                            <Dialog
                                icon="chat"
                                kind="neutral"
                                header={header}
                                isOpen={isOpen}
                                onClose={() => setIsOpen(false)}
                                {...args}
                            >
                                <p>
                                    Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
                                    Maecenas aliquet mauris ut tempus.
                                </p>
                                <AvoidRerenderingModalBody
                                    onSave={data => {
                                        console.log('CustomDialog, data is => ', data);
                                        onSave(data);
                                    }}
                                />
                                <Button
                                    onClick={() => {
                                        onClose();
                                    }}
                                >
                                    Save data and close the dialog
                                </Button>
                            </Dialog>
                        </>
                    );
                };`
            }
        },
    },
};

const AvoidRerenderingModalBody = ({ onSave }) => {
    const options = [
        { label: 'AntiqueWhite', id: '#FAEBD7' },
        { label: 'Aqua', id: '#00FFFF' },
        { label: 'Aquamarine', id: '#7FFFD4' },
        { label: 'Azure', id: '#F0FFFF' },
        { label: 'Beige', id: '#F5F5DC' },
    ];

    const [value, setValue] = React.useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);

    return (
        <Dropdown
            id="epo-dropdown-97586"
            value={value}
            onChange={params => {
                setValue(params.value);
                onSave(params.value);
            }}
            options={options}
            className="mt-m mb-m"
        />
    );
};

export const Example = ({ header = 'Lorem ipsum dolor sit amet', ...args }: IPropTypes) => {
    const [isOpen, setIsOpen] = useState(true);

    const onSave = data => {
        console.log('Saved data', data);
    };

    const onClose = () => setIsOpen(false);

    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Open the dialog</Button>
            <Dialog
                icon="chat"
                kind="neutral"
                header={header}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                {...args}
            >
                <p>
                    Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
                    Maecenas aliquet mauris ut tempus.
                </p>
                <AvoidRerenderingModalBody
                    onSave={data => {
                        console.log('CustomDialog, data is => ', data);
                        onSave(data);
                    }}
                />
                <Button
                    onClick={() => {
                        onClose();
                    }}
                >
                    Save data and close the dialog
                </Button>
            </Dialog>
        </>
    );
};
