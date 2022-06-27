import React from "react";
import { ThemeSwitcher } from "./DocsThemeSwitcher";
import { Button, ButtonProps } from '../../Components/Button';
import { Story, Source } from '@storybook/addon-docs/blocks';
import { OpenInNew } from '../../Icons/OpenInNew';
import { LayerTooltip } from '../../Components/Layer';
import { DrupalImg, FigmaImg, GitHubImg, OpenSourceImg, StorybookImg } from './Images/logos';

export function capitalizeFirstLetter(string: string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

export const breakpoint1 = 1200;
export const breakpoint2 = 775;
export const breakpoint3 = 450;

export const ExampleItem = ({ title, description, storyId, cols, tags, story, onOpenStory, url, containerSize }: any) => {
    const [showCode, setShowCode] = React.useState(false);
    return (
        <div className={`${(containerSize < breakpoint2) ? "col-xs-12" : cols} d-flex mb-l`}>
            <div className="flex-grow-1 d-flex flex-column">
                <h4 className="mb-m mt-s">{title}</h4>
                {description}
                <div data-themeswitcher="theme-switcher-control" className={` bg-body text-primary border round border-light ${showCode ? '' : 'flex-grow-1'}`}>
                    <div className=" border-bottom border-light bg-heading p-s d-flex justify-content-between align-items-center">
                        <div className="d-flex flex-wrap align-items-center">
                            {tags.map((tag: any, i: number) => {
                                return (<span key={i} className={`${tag.theme} table-tag m-xs`} >{tag.label}</span>)
                            })}
                        </div>
                        <div className="d-flex flex-grow-1 align-items-center justify-content-end">
                            <Button
                                theme="toggle"
                                size='mini'
                                onClick={() => setShowCode(!showCode)}
                                isSelected={showCode}
                                iconBefore="code" />
                            <Button
                                //$as="a"
                                // href={"/?path=/story/" + storyId}
                                target="_black"
                                theme="toggle"
                                size='mini'
                                className="ml-s"
                                onClick={() => onOpenStory && onOpenStory("/?nav=0&path=/story/" + storyId)}
                                isSelected={showCode}
                                startEnhancer={<OpenInNew size="small" color="inherit" />} />
                            <ThemeSwitcher
                                theme="toggle"
                                size='mini'
                                className="ml-s" />
                        </div>
                    </div>
                    <div className="p-m">
                        <span className=""><Story id={storyId} /></span>
                        {/* {story} */}
                    </div>
                </div>
                <div className={`${showCode ? '' : 'd-none'}`}>
                    <Source id={storyId} dark />
                </div>
            </div>
        </div>
    )
}


export const ComponentInfo = ({ infoDescription }: any) => {
    return (<div className="d-flex justify-content-between align-items-end bg-canvas p-m border border-light mb-l">
        <div>
            <LayerTooltip content="Design system documentation" placement='bottomLeft'>
                <a target="_blank" href={infoDescription.drupal} className="mr-m d-inline-block"><DrupalImg style={{ height: '30px' }} /></a>
            </LayerTooltip>
            <LayerTooltip content="Figma definition" placement='bottomLeft'>
                <a target="_blank" href={infoDescription.figma} className="mr-m d-inline-block"><FigmaImg style={{ height: '28px' }} /></a>
            </LayerTooltip>
            <LayerTooltip content="Storybook page" placement='bottomLeft'>
                <a target="_blank" href={infoDescription.storybook} className="mr-m d-inline-block"><StorybookImg style={{ height: '30px' }} /></a>
            </LayerTooltip>
            <LayerTooltip content="Code repository" placement='bottomLeft'>
                <a target="_blank" href={infoDescription.repository} className="mr-m d-inline-block"><GitHubImg style={{ height: '28px' }} /></a>
            </LayerTooltip>
            {infoDescription.original && <LayerTooltip content={infoDescription.based + " documentation"} placement='bottomLeft'>
                <a target="_blank" href={infoDescription.original} className="mr-m d-inline-block"><OpenSourceImg style={{ height: '30px' }} /></a>
            </LayerTooltip>}
        </div>
        <div className="flex-grow-1 text-right">
            <h6 className="mt-0 mb-s">Current version:
                <span className="table-tag info ml-s">v3.0.25</span>
            </h6>
            <h6 className="mt-s mb-0">Compatible with:
                <span className="table-tag warning ml-s">v2.0</span>
                <span className="table-tag positive ">v3.0</span>
            </h6>
        </div>
    </div>)
}

