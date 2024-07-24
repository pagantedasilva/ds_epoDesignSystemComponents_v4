import React from 'react';
import { PlaygroundLite as StepperExample } from '../../Components/Stepper/storybook/Stepper.pg.stories';
import { PlaygroundLite as TabsExample } from '../../Components/Tabs/storybook/_Playground.docs.stories';

export const ShowcaseNavigation = () => {

    const _internalData = {
        notification: {
            text: 'User communication coming from the system or from another user, i.e., inbox message',
            externalLink: { text: 'Take action', action: () => alert('click') },
            link: { text: 'Open page', url: 'javascript:void(0)' },
        },
    };

    return (<>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <StepperExample
                        readOnly={false}
                        model={[
                            { label: 'Personal' },
                            { label: 'Seat' },
                            { label: 'Payment' },
                            { label: 'Confirmation' },
                        ]}
                    />
                </div>
            </div>
            <div className='col'>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'>
                    <div className="mb-m"><TabsExample /></div>
                </div>
            </div>
        </div>
    </>)
}