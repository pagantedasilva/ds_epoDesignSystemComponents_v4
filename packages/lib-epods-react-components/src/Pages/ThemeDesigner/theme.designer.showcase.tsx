import React from 'react';
import { Tab } from '../../Components/Tab';
import { Tabs } from '../../Components/Tabs';
import { Label } from '../../Components/Typography';
import { ShowcaseBasics } from './theme.designer.showcase.basics';
import { ShowcaseForms } from './theme.designer.showcase.forms';
import { ShowcaseInformation } from './theme.designer.showcase.information';
import { ShowcaseOverlays } from './theme.designer.showcase.overlays';
import { ShowcaseNavigation } from './theme.designer.showcase.navigation';

export const Showcase = ({ activeCodeView, colorOptions, sizeOptions, buttonOptions, notificationOptions }: any) => {

    const buildStyles = () => {
        let _returnString = '';
        Object.keys(colorOptions).forEach((_val, _key) => {
            _returnString += `
    ${_val}: ${colorOptions[_val][0].id};`;
        });
        return _returnString;
    };

    const buildButtonStyles = () => {
        let _returnString = '';
        Object.keys(buttonOptions).forEach((_val) => {
            _returnString += `
    ${_val}: ${buttonOptions[_val]};`;
        });
        return _returnString;
    }

    const buildNotificationStyles = () => {
        let _returnString = '';
        Object.keys(notificationOptions).forEach((_val) => {
            _returnString += `
    ${_val}: ${notificationOptions[_val]};`;
        });
        return _returnString;
    }

    const buildSizeStyles = () => {
        let _returnString = '';
        Object.keys(sizeOptions).forEach((_val) => {
            _returnString += `
    ${_val}: ${sizeOptions[_val]};`;
        });
        return _returnString;
    }

    return (<div className='col border-right bg-light  h-100 scrollable-y pt-m text-primary'>
        
		<Tabs>
			<Tab title="Basics">
                <ShowcaseBasics />
            </Tab>
			<Tab title="Forms">
                <ShowcaseForms />
            </Tab>
			<Tab title="Navigation">
                <ShowcaseNavigation />
            </Tab>
			<Tab title="Information">
                <ShowcaseInformation />
            </Tab>
			<Tab title="Overlays">
                <ShowcaseOverlays />
            </Tab>
        </Tabs>
        
        

        {activeCodeView && <div className='bg p-m border border-light w-100'
            style={{
                position: 'sticky', bottom: '0', zIndex: '2', boxShadow: "var(--epods--box-shadow-second-top)",
                maxHeight: '450px', overflow: 'auto'
            }}>

            <Tabs>
                <Tab title="Foundations">
                    <Label>Sizing</Label>
                    <pre style={{ height: '300px' }} className='border bg-light scrollable-y mb-m text-primary'>
                        {`.custom-theme {`}
                        {buildSizeStyles()}
                        {`}`}
                    </pre>
                </Tab>
                <Tab title="Theme variables">
                    <Label>Theme</Label>
                    <pre style={{ height: '300px' }} className='border bg-light scrollable-y mb-m text-primary'>
                        {`.custom-theme {`}
                        {buildStyles()}
                        {`}`}
                    </pre>
                </Tab>
                <Tab title="Components variables">
                    <Label>Button</Label>
                    <pre style={{ height: '300px' }} className='border bg-light scrollable-y mb-m text-primary'>
                        {`.custom-theme [data-epo='epo-button-#{$version}'],
.custom-theme .epo-upload-#{$version},
.custom-theme ::part(epo-button-#{$version}),
.custom-theme ::part(epo-upload-#{$version}) {`}
                        {buildButtonStyles()}
                        {`}`}
                    </pre>
                    <Label>Notification</Label>
                    <pre style={{ height: '300px' }} className='border bg-light scrollable-y mb-m text-primary'>
                        {`.custom-theme [data-epo='epo-notification-30x'],
.custom-theme ::part(epo-notification-30x) {`}
                        {buildNotificationStyles()}
                        {`}`}
                    </pre>
                </Tab>
            </Tabs>

        </div>}
    </div>)
}