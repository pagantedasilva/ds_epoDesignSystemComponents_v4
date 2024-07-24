import React from 'react';
import { Checkbox } from '../../Components/Checkbox';
import { PlaygroundLite as RadioExample } from '../../Components/Radio-group/storybook/Radio.pg.stories';
import { Toggle } from '../../Components/Toggle';
import { PlaygroundLite as SliderExample } from '../../Components/Slider/storybook/Slider.pg.stories';
import { PlaygroundLite as InputExample } from '../../Components/Input/storybook/_Playground.docs.stories';
import { Icons } from '../../Components/Input/storybook/ThemeAndLayout.icons.docs.stories';

export const ShowcaseForms = () => {

    return (<>

        <div className='row mb-m'>
            <div className='col d-flex flex-column'>
                <h2>Checkbox</h2>
                <div className='bg p-m border border-light flex-grow-1'>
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
            <div className='col d-flex flex-column'>
                <h2>RadioGroup</h2>
                <div className='bg p-m border border-light flex-grow-1'>{<RadioExample />}</div>
            </div>
        </div>
        <div className='row mb-m'>
            <div className='col d-flex flex-column'>
                <h2>Toggle</h2>
                <div className='bg p-m border border-light flex-grow-1'>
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
            <div className='col d-flex flex-column'>
                <h2>Slider</h2>
                <div className='bg p-m border border-light flex-grow-1'>
                    <SliderExample range={false} value={[5]} />
                </div>
            </div>
        </div>

        <h2>Input</h2>
        <div className='bg p-m border border-light flex-grow-1'> <Icons /> </div>
    </>)
}