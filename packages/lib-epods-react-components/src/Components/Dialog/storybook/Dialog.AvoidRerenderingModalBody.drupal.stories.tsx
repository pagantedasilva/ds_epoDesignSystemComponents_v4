import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';

export default {
    title: 'Drupal/Overlays/Dialog/AvoidRerenderingModal',
    component: Dialog,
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

export const Example = () => {
    const [isOpen, setIsOpen] = useState(true);

    const onSave = data => {
        console.log('Saved data', data);
    };

    const onClose = () => setIsOpen(false);

    return (
        <div className="p-m" style={{ height: '350px' }}>
            <Button onClick={() => setIsOpen(true)}>Open the dialog</Button>
            <Dialog
                icon="chat"
                kind="neutral"
                header="Dialog header title"
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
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
        </div>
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

export const Example = () => {
    const [isOpenAvoid, setIsOpenAvoid] = useState(false);

    const onSave = data => {
        console.log('Saved data', data);
    };

    const onClose = () => setIsOpenAvoid(false);

    return (
        <div className="p-m" style={{ height: '350px' }}>
            <Button onClick={() => setIsOpenAvoid(true)}>Open the dialog</Button>
            <Dialog
                icon="chat"
                kind="neutral"
                header="Dialog header title"
                isOpen={isOpenAvoid}
                autofocus={false}
                focusLock={false}
                onClose={() => setIsOpenAvoid(false)}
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
        </div>
    );
};
