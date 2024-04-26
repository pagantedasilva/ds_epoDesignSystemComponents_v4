import React from 'react';
import { PlaceholderComponent } from '../../../../../lib-epods-react-components/src/Utilities/utils/Storybook/Customs';
import { Button } from '../../../../../lib-epods-react-components/src/Components/Button';
import { Feedback } from '../../../../../lib-epods-react-components/src/Components/Feedback';
import { Link } from '../../../../../lib-epods-react-components/src/Components/Link';
import { NotificationFooter } from '../../../../../lib-epods-react-components/src/Components/Notification';
import { argTypes } from './config/argTypes';

export default {
    title: 'Overlays/Feedback/Theme and layout/Cutom Layout',
    component: Feedback,
	argTypes: argTypes,
};

export const CutomLayout = ({...args} ) => (
    <div>
        <Feedback {...args} 
            link={{ text: `Undo`, url: 'javascript:void(0)' }}
            className="w-100"
            text={<div className="w-100">
                <PlaceholderComponent className="mt-0"/>
                <NotificationFooter>
                    <Link href="#">Read more</Link>
                    <Button>Go</Button>
                </NotificationFooter>
            </div>} 
        >
        </Feedback>
    </div>
);