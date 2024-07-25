import React from 'react';
import { Notification } from '../../Components/Notification';
import { Feedback } from '../../Components/Feedback';

export const ShowcaseOverlays = () => {

    const _internalData = {
        notification: {
            text: 'User communication coming from the system or from another user, i.e., inbox message',
            externalLink: { text: 'Take action', action: () => alert('click') },
            link: { text: 'Open page', url: 'javascript:void(0)' },
        },
    };

    return (<>
    <h2>Notification</h2>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Notification
                        text={_internalData.notification.text}
                        externalLink={_internalData.notification.externalLink}
                        link={_internalData.notification.link}
                    />
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Notification
                        theme='info'
                        text={_internalData.notification.text}
                        externalLink={_internalData.notification.externalLink}
                        link={_internalData.notification.link}
                    />
                </div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Notification
                        theme='positive'
                        text={_internalData.notification.text}
                        externalLink={_internalData.notification.externalLink}
                        link={_internalData.notification.link}
                    />
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Notification
                        theme='negative'
                        text={_internalData.notification.text}
                        externalLink={_internalData.notification.externalLink}
                        link={_internalData.notification.link}
                    />
                </div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Notification
                        theme='warning'
                        text={_internalData.notification.text}
                        externalLink={_internalData.notification.externalLink}
                        link={_internalData.notification.link}
                    />
                </div>
            </div>
            <div className='col'>
            </div>
        </div>
        <h2>Feedback</h2>
        <div className='bg p-m border border-light mb-m'>
            <Feedback
                text={_internalData.notification.text}
                link={_internalData.notification.link}
            />
        </div>

        <div className='bg p-m border border-light mb-m'>
            <Feedback
                theme='positive'
                text={_internalData.notification.text}
                link={_internalData.notification.link}
            />
        </div>

        <div className='bg p-m border border-light mb-m'>
            <Feedback
                theme='negative'
                text={_internalData.notification.text}
                link={_internalData.notification.link}
            />
        </div>
        <div className='bg p-m border border-light mb-m'>
            <Feedback
                theme='warning'
                text={_internalData.notification.text}
                link={_internalData.notification.link}
            />
        </div>
    </>)
}