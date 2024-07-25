import React from 'react';
import { Avatar } from '../../Components/Avatar';
import { Badge } from '../../Components/Badge';
import { Button } from '../../Components/Button';
import { StatefulButtonGroup } from '../../Components/Button-group';
import { Example as CardExample } from '../../Components/Card/storybook/Card.cardfooter.drupal.stories';
import { Checkbox } from '../../Components/Checkbox';
import { PlagroundLite as TableExample } from '../../Components/Data-table/storybook/Datatable.pg.stories';
import { Playground as IconExample } from '../../Components/Icon/storybook/_Playground.docs.stories';
import { PlaygroundLite as InputExample } from '../../Components/Input/storybook/_Playground.docs.stories';
import { Notification } from '../../Components/Notification';
import { Feedback } from '../../Components/Feedback';
import { Example as PanelExample } from '../../Components/Panel/storybook/Panel.panelfooter.drupal.stories';
import { PlaygroundLite as ProgressBarExample } from '../../Components/Progress-bar/storybook/ProgressBar.pg.stories'; /*  */
import { PlaygroundLite as RadioExample } from '../../Components/Radio-group/storybook/Radio.pg.stories';
import { PlaygroundLite as SkeletonExample } from '../../Components/Skeleton/storybook/Skeleton.pg.stories';
import { PlaygroundLite as SliderExample } from '../../Components/Slider/storybook/Slider.pg.stories';
import { PlaygroundLite as StepperExample } from '../../Components/Stepper/storybook/Stepper.pg.stories';
import { PlaygroundLite as TabsExample } from '../../Components/Tabs/storybook/_Playground.docs.stories';
import { Themes as TagExample } from '../../Components/Tag/storybook/Tag.stories';
import { Toggle } from '../../Components/Toggle';
import { Label } from '../../Components/Typography';
import { Tabs } from '../../Components/Tabs';
import { Tab } from '../../Components/Tab';



export const Showcase = ({ activeCodeView, colorOptions, sizeOptions, buttonOptions, notificationOptions }: any) => {

    const _internalData = {
        notification: {
            text: 'User communication coming from the system or from another user, i.e., inbox message',
            externalLink: { text: 'Take action', action: () => alert('click') },
            link: { text: 'Open page', url: 'javascript:void(0)' },
        },
    };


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

    return (<div className='col border-right bg-light  h-100 scrollable-y'>
        <div className='bg my-m p-m border border-light'>
            <Button className='ml-s' theme='primary'>
                Button
            </Button>
            <Button className='ml-s' theme='secondary'>
                Button
            </Button>
            <Button className='ml-s' theme='tertiary'>
                Button
            </Button>
            <Button className='ml-s' theme='toggle'>
                Button
            </Button>
            <Button className='ml-s' theme='tertiary-phantom'>
                Button
            </Button>
            <Button className='ml-s' theme='toggle-phantom'>
                Button
            </Button>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <>
                        <Button className="mr-m mb-m">default</Button>
                        <Button shape="pill" className="mr-m mb-m">
                            pill
                        </Button>
                        <Button shape="round" className="mr-m mb-m">
                            round
                        </Button>
                        <Button shape="square" className="mr-m mb-m">
                            square
                        </Button>
                        <Button shape="last" className="mr-m mb-m">
                            last
                        </Button>
                        <Button shape="first" className="mr-m mb-m">
                            first
                        </Button>
                        <br /><br />

                        <Button className="mr-m mb-m" iconBefore="search" />
                        <Button shape="pill" className="mr-m mb-m" iconBefore="search" />
                        <Button shape="round" className="mr-m mb-m" iconBefore="search" />
                        <Button shape="square" className="mr-m mb-m" iconBefore="search" />
                        <Button shape="last" className="mr-m mb-m" iconBefore="search" />
                        <Button shape="first" className="mr-m mb-m" iconBefore="search" />
                    </>
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <div className="mb-s">
                        <Button size="large" className="mr-m mb-m">
                            Large
                        </Button>
                        <Button className="mr-m mb-m">
                            Default
                        </Button>
                        <Button className="mr-m mb-m" size="compact">
                            Compact
                        </Button>
                        <Button className="mr-m mb-m" size="mini">
                            Mini
                        </Button>
                    </div>
                    <div className="mb-s">
                        <Button iconBefore="arrow_forward" size="large" className="mr-m mb-m">
                            Large
                        </Button>
                        <Button iconBefore="arrow_forward" className="mr-m mb-m">
                            Default
                        </Button>
                        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="compact">
                            Compact
                        </Button>
                        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="mini">
                            Mini
                        </Button>
                    </div>
                    <div className="mb-s">
                        <Button iconBefore="arrow_forward" size="large" className="mr-m mb-m" aria-label="Edit" />
                        <Button iconBefore="arrow_forward" className="mr-m mb-m" aria-label="Edit" />
                        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="compact" aria-label="Edit" />
                        <Button iconBefore="arrow_forward" className="mr-m mb-m" size="mini" aria-label="Edit" />
                    </div>
                </div>
            </div>
        </div>
        <div className='bg my-m p-m border border-light'>
            <StatefulButtonGroup mode="radio" initialState={{ selected: 0 }} className='mb-m'>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
            </StatefulButtonGroup>
            <StatefulButtonGroup mode="radio" initialState={{ selected: 0 }} theme='secondary' className='mb-m'>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
            </StatefulButtonGroup>
            <StatefulButtonGroup mode="radio" initialState={{ selected: 0 }} theme='tertiary'>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
                <Button>Button</Button>
            </StatefulButtonGroup>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>{<CardExample />}</div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light'>{<PanelExample />}</div>
            </div>
        </div>
        <div className='bg my-m p-m border border-light'>
            <TableExample rowsPerPage={3} paginator />
        </div>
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
                <div className='bg p-m border border-light'>
                    <div className='mb-m'>
                        <Toggle />
                        <Toggle checked />
                        <Toggle checked error />
                        <Toggle disabled />
                    </div>
                    <div className='mb-m'>
                        <Toggle innerLabels={['On', 'Off']} />
                        <Toggle checked innerLabels={['On', 'Off']} />
                        <Toggle checked error innerLabels={['On', 'Off']} />
                        <Toggle disabled innerLabels={['On', 'Off']} />
                    </div>
                    <div>
                        <Toggle>Toggle label</Toggle>
                    </div>
                </div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Checkbox className='mb-m' description='Optional text'>
                        Checkbox label
                    </Checkbox>
                    <Checkbox className='mb-m' checked>
                        Checkbox label
                    </Checkbox>
                    <Checkbox className='mb-m' checked error>
                        Checkbox label
                    </Checkbox>
                    <Checkbox className='mb-m' disabled>
                        Checkbox label
                    </Checkbox>
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light'>{<RadioExample />}</div>
            </div>
        </div>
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
                <div className='bg p-m mb-m border border-light'>
                    <SliderExample range={false} value={[5]} />
                </div>
                <div className='bg p-m border border-light'><ProgressBarExample showLabel /> </div>
            </div>
        </div>
        <div className='bg my-m p-m border border-light'> <InputExample /> </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'>
                    <Avatar name='Manuel Calvo' />
                    <span className=' pl-s text-semibold'>Manuel Calvo</span>
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'>
                    <Badge>50</Badge>
                    <Badge theme='green' className='ml-m'>
                        1
                    </Badge>
                    <Badge theme='red' className='ml-m'>
                        6000
                    </Badge>
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'> <IconExample /> </div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light'> <TagExample /></div>
            </div>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'>
                    <div className="mb-m"><TabsExample /></div>
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m mb-m border border-light'>
                    <SkeletonExample height={'80px'} width={'150px'} animation />
                </div>
            </div>
        </div>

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