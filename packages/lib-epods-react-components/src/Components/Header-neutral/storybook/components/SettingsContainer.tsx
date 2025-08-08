import React from 'react';
import { Button } from '../../../Button';

const SettingsContainer = ({ close }) => {
    return (
        <div>
            <div className="h-100">Content of settings</div>
            <div>
                <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
                <div className="px-m d-flex justify-content-end">
                    <div>
                        <Button onClick={() => close()}>Apply</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsContainer;
