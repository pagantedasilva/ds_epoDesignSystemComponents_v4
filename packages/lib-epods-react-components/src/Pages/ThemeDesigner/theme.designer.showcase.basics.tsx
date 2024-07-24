import React from 'react';
import { Button } from '../../Components/Button';
import { StatefulButtonGroup } from '../../Components/Button-group';
import { Themes } from '../../Components/Button/storybook/ThemeAndLayout.themes.docs.stories';
import { Shapes } from '../../Components/Button/storybook/ThemeAndLayout.shapes.docs.stories';
import { Sizes } from '../../Components/Button/storybook/ThemeAndLayout.sizes.docs.stories';
import { Themes as BGThemes} from '../../Components/Button-group/storybook/ThemeAndLayout.themes.docs.stories';
import { PlaygroundLite as BGPlayground } from '../../Components/Button-group/storybook/_Playground.docs.stories';
import { Basic } from '../../Components/Dropdown-button/storybook/ThemeAndLayout.Basic.docs.stories';
import { LabelFromOptions } from '../../Components/Split-button/storybook/SplitButton.docs.stories';



export const ShowcaseBasics = () => {

    return (<>
    <h2>Button</h2>
        <div className='bg my-m p-m border border-light'>
            <Themes />
        </div>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light h-100'>
                    <Shapes />
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light h-100'>
                    <Sizes />
                </div>
            </div>
        </div>
        <h2>ButtonGroup</h2>
        <div className='row mb-m'>
            <div className='col'>
                <div className='bg p-m border border-light h-100'>
                <BGThemes />
                </div>
            </div>
            <div className='col'>
                <div className='bg p-m border border-light h-100'>
                    <BGPlayground />
                </div>
            </div>
        </div>        
        
        <div className='row mb-m'>
            <div className='col'>
            <h2>DropdownButton</h2>
                <div className='bg p-m border border-light h-100'>
                <Basic />
                </div>
            </div>
            <div className='col'>
            <h2>SplitButton</h2>
                <div className='bg p-m border border-light h-100'>
                    <LabelFromOptions />
                </div>
            </div>
        </div> 
    </>)
}