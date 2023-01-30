import React from "react";
import { ThemeSwitcher } from "./DocsThemeSwitcher";
import { Button, ButtonProps } from '../../Components/Button';
import { Story, Source } from '@storybook/addon-docs/blocks';
import { OpenInNew } from '../../Icons/OpenInNew';
import { Code } from '../../Icons/Code';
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
            <div className="flex-grow-1 d-flex flex-column w-100">
                <h4 className="mb-m mt-s">{title}</h4>
                {description}
                <div data-themeswitcher="theme-switcher-control" className={` bg-body light text-primary border round border-light ${showCode ? '' : 'flex-grow-1'}`}>
                    <div className=" border-bottom border-light bg-heading p-s d-flex justify-content-between align-items-center">
                        <div className="d-flex flex-wrap align-items-center">
                            {tags.map((tag: any, i: number) => {
                                return (<span key={i} className={`${tag.theme} table-tag m-xs`} >{tag.label}</span>)
                            })}
                        </div>
                        <div className="d-flex flex-grow-1 align-items-center justify-content-end">
                            <Button
                                theme="toggle-phantom"
                                size='compact'
                                className="force-square-height-based"
                                onClick={() => setShowCode(!showCode)}
                                isSelected={showCode}
                                startEnhancer={<Code size="small" color="inherit" />} /> 
                            <Button
                                //$as="a"
                                // href={"/?path=/story/" + storyId}
                                target="_black"
                                theme="toggle-phantom"
                                size='compact'
                                className="force-square-height-based ml-xs"
                                onClick={() => onOpenStory && onOpenStory("/?nav=0&path=/story/" + storyId)}
                                isSelected={showCode}
                                startEnhancer={<OpenInNew size="small" color="inherit" />} />
                            <ThemeSwitcher
                                theme="toggle-phantom"
                                size='compact'
                                className="force-square-height-based ml-xs" />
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
    return (<div className="d-flex justify-content-between align-items-end bg-canvas p-s border border-light mb-m2 pl-s2">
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

export const themeColoursArray = [
    "var(--epods--color-text-primary)",
    "var(--epods--color-text-secondary)",
    "var(--epods--color-text-primary-action)",
    "var(--epods--color-text-inverted)",
    "var(--epods--color-text-ds-blue)",
    "var(--epods--color-text-ds-dark)",
    "var(--epods--color-border)",
    "var(--epods--color-border-light)",
    "var(--epods--color-border-active)",
    "var(--epods--color-border-bg)",
    "var(--epods--color-border-focus)",
    "var(--epods--color-bg-canvas)",
    "var(--epods--color-bg)",
    "var(--epods--color-bg-light)",
    "var(--epods--color-bg-first-elevation)",
    "var(--epods--color-bg-second-elevation)",
    "var(--epods--color-bg-third-elevation)",
    "var(--epods--color-bg-forth-elevation)",
    "var(--epods--color-bg-fifth-elevation)",
    "var(--epods--color-bg-primary)",
    "var(--epods--color-bg-secondary)",
    "var(--epods--color-bg-tertiary)",
    "var(--epods--color-bg-toggle)",
    "var(--epods--color-bg-heading)",
    "var(--epods--color-bg-inactive)",
    "var(--epods--color-bg-inactive-boxes)",
    "var(--epods--color-bg-overlays)",
    "var(--epods--color-bg-visited)",
    "var(--epods--color-bg-input)",
    "var(--epods--color-bg-input-readonly)",
    "var(--epods--color-bg-info)",
    "var(--epods--color-bg-ds)",
    "var(--epods--color-bg-autofill)",
    "var(--epods--color-bg-hover)",
    "var(--epods--color-bg-primary-hover)",
    "var(--epods--color-bg-secondary-hover)",
    "var(--epods--color-bg-tertiary-hover)",
    "var(--epods--color-bg-toggle-hover)",
    "var(--epods--color-bg-heading-hover)",
    "var(--epods--color-bg-inactive-boxes-hover)",
    "var(--epods--color-bg-active)",
    "var(--epods--color-bg-primary-active)",
    "var(--epods--color-bg-secondary-active)",
    "var(--epods--color-bg-tertiary-active)",
    "var(--epods--color-bg-toggle-active)",
    "var(--epods--color-bg-highlight-active)",
    "var(--epods--color-bg-primary-disabled)",
    "var(--epods--color-bg-secondary-disabled)",
    "var(--epods--color-bg-tertiary-disabled)",
    "var(--epods--color-bg-toggle-disabled)",
    "var(--epods--color-bg-inactive-boxes-disabled)",
    "var(--epods--color-signal-success-bg)",
    "var(--epods--color-signal-success-border)",
    "var(--epods--color-signal-success-text)",
    "var(--epods--color-signal-success-icon)",
    "var(--epods--color-signal-warning-bg)",
    "var(--epods--color-signal-warning-border)",
    "var(--epods--color-signal-warning-text)",
    "var(--epods--color-signal-warning-icon)",
    "var(--epods--color-signal-error-bg)",
    "var(--epods--color-signal-error-border)",
    "var(--epods--color-signal-error-text)",
    "var(--epods--color-signal-error-icon)",
    "var(--epods--color-signal-info-bg)",
    "var(--epods--color-signal-info-border)",
    "var(--epods--color-signal-info-text)",
    "var(--epods--color-signal-info-icon)",
    "var(--epods--color-signal-neutral-border)",
    "var(--epods--color-text-button)",
    "var(--epods--color-text-button-secondary)",
    "var(--epods--color-text-button-secondary-hover)",
    "var(--epods--color-text-button-secondary-active)",
    "var(--epods--color-text-button-secondary-disabled)",
    "var(--epods--color-text-button-tertiary)",
    "var(--epods--color-text-button-tertiary-hover)",
    "var(--epods--color-text-button-tertiary-active)",
    "var(--epods--color-text-button-toggle-hover)",
    "var(--epods--color-text-button-toggle-active)",
    "var(--epods--color-text-button-tertiary-disabled)",
    "var(--epods--color-bg-badge-red)",
    "var(--epods--color-bg-badge-grey)",
    "var(--epods--color-bg-badge-green)",
    "var(--epods--color-bg-badge-red-disabled)",
    "var(--epods--color-bg-badge-grey-disabled)",
    "var(--epods--color-bg-badge-green-disabled)",
    "var(--epods--color-text-badge-red)",
    "var(--epods--color-text-badge-grey)",
    "var(--epods--color-text-badge-green)",
    "var(--epods--color-text-badge-red-disabled)",
    "var(--epods--color-text-badge-grey-disabled)",
    "var(--epods--color-text-badge-green-disabled)",
    "var(--epods--color-border-badge-red)",
    "var(--epods--color-border-badge-grey)",
    "var(--epods--color-border-badge-green)",
    "var(--epods--color-border-badge-red-disabled)",
    "var(--epods--color-border-badge-grey-disabled)",
    "var(--epods--color-border-badge-green-disabled)",
    "var(--epods--skeleton-background-animation)",
    "var(--epods--skeleton-background-animation-stripe)",
    "var(--epods--color-btn-link-hover)",
    "var(--epods--color-btn-link-active)",
    "var(--epods--color-btn-link-disabled)",
    //"var(--epods--color-link"), 
    "var(--epods--color-link-text)",
    "var(--epods--color-link-text-hover)",
    "var(--epods--color-link-text-active)",
    "var(--epods--color-link-text-visited)",
    "var(--epods--color-link-text-disabled)",
    "var(--epods--color-text-tab)",
    "var(--epods--color-text-tab-hover)",
    "var(--epods--color-text-tab-disabled)",
    "var(--epods--color-bg-tag-indigo)",
    "var(--epods--color-bg-tag-cyan)",
    "var(--epods--color-bg-tag-bluegrey)",
    "var(--epods--color-bg-tag-outline)",
    "var(--epods--color-bg-tag-indigo-hover)",
    "var(--epods--color-bg-tag-cyan-hover)",
    "var(--epods--color-bg-tag-bluegrey-hover)",
    "var(--epods--color-bg-tag-outline-hover)",
    "var(--epods--color-bg-tag-indigo-active)",
    "var(--epods--color-bg-tag-cyan-active)",
    "var(--epods--color-bg-tag-bluegrey-active)",
    "var(--epods--color-bg-tag-outline-active)",
    "var(--epods--color-bg-tag-disabled)",
    "var(--epods--color-bg-tag-outline-disabled)",
    "var(--epods--color-text-tag)",
    "var(--epods--color-text-tag-outline)",
    "var(--epods--color-text-tag-disabled)",
    "var(--epods--color-text-tag-outline-disabled)",
    "var(--epods--color-bg-toggle-off)",
    "var(--epods--color-bg-toggle-off-hover)",
    "var(--epods--color-bg-toggle-off-disabled)",
    "var(--epods--color-bg-toggle-error)",
    "var(--epods--color-bg-toggle-error-hover)",
    "var(--epods--color-bg-paginator-toggle)",
    "var(--epods--color-bg-avatar)",
    "var(--epods--color-bg-scroll)",
    "var(--epods--color-ds-dark)",
    "var(--epods--color-white)",
    "var(--epods--color-background-btn-primary-active)",
    "var(--epods--color-btn-primary-disabled)",
    "var(--epods--item-hover)"
]

export const colourPaletteArray = [
    "var(--epods--color-red-50)",
    "var(--epods--color-red-100)",
    "var(--epods--color-red-200)",
    "var(--epods--color-red-300)",
    "var(--epods--color-red-400)",
    "var(--epods--color-red-500)",
    "var(--epods--color-red-600)",
    "var(--epods--color-red-700)",
    "var(--epods--color-red-800)",
    "var(--epods--color-red-900)",
    "var(--epods--color-red-a-100)",
    "var(--epods--color-red-a-200)",
    "var(--epods--color-red-a-400)",
    "var(--epods--color-red-a-700)",
    "var(--epods--color-pink-50)",
    "var(--epods--color-pink-100)",
    "var(--epods--color-pink-200)",
    "var(--epods--color-pink-300)",
    "var(--epods--color-pink-400)",
    "var(--epods--color-pink-500)",
    "var(--epods--color-pink-600)",
    "var(--epods--color-pink-700)",
    "var(--epods--color-pink-800)",
    "var(--epods--color-pink-900)",
    "var(--epods--color-pink-a-100)",
    "var(--epods--color-pink-a-200)",
    "var(--epods--color-pink-a-400)",
    "var(--epods--color-pink-a-700)",
    "var(--epods--color-purple-50)",
    "var(--epods--color-purple-100)",
    "var(--epods--color-purple-200)",
    "var(--epods--color-purple-300)",
    "var(--epods--color-purple-400)",
    "var(--epods--color-purple-500)",
    "var(--epods--color-purple-600)",
    "var(--epods--color-purple-700)",
    "var(--epods--color-purple-800)",
    "var(--epods--color-purple-900)",
    "var(--epods--color-purple-a-100)",
    "var(--epods--color-purple-a-200)",
    "var(--epods--color-purple-a-400)",
    "var(--epods--color-purple-a-700)",
    "var(--epods--color-deeppurple-50)",
    "var(--epods--color-deeppurple-100)",
    "var(--epods--color-deeppurple-200)",
    "var(--epods--color-deeppurple-300)",
    "var(--epods--color-deeppurple-400)",
    "var(--epods--color-deeppurple-500)",
    "var(--epods--color-deeppurple-600)",
    "var(--epods--color-deeppurple-700)",
    "var(--epods--color-deeppurple-800)",
    "var(--epods--color-deeppurple-900)",
    "var(--epods--color-deeppurple-a-100)",
    "var(--epods--color-deeppurple-a-200)",
    "var(--epods--color-deeppurple-a-400)",
    "var(--epods--color-deeppurple-a-700)",
    "var(--epods--color-indigo-50)",
    "var(--epods--color-indigo-100)",
    "var(--epods--color-indigo-200)",
    "var(--epods--color-indigo-300)",
    "var(--epods--color-indigo-400)",
    "var(--epods--color-indigo-500)",
    "var(--epods--color-indigo-600)",
    "var(--epods--color-indigo-700)",
    "var(--epods--color-indigo-800)",
    "var(--epods--color-indigo-900)",
    "var(--epods--color-indigo-a-100)",
    "var(--epods--color-indigo-a-200)",
    "var(--epods--color-indigo-a-400)",
    "var(--epods--color-indigo-a-700)",
    "var(--epods--color-blue-50)",
    "var(--epods--color-blue-100)",
    "var(--epods--color-blue-200)",
    "var(--epods--color-blue-300)",
    "var(--epods--color-blue-400)",
    "var(--epods--color-blue-500)",
    "var(--epods--color-blue-600)",
    "var(--epods--color-blue-700)",
    "var(--epods--color-blue-800)",
    "var(--epods--color-blue-900)",
    "var(--epods--color-blue-a-100)",
    "var(--epods--color-blue-a-200)",
    "var(--epods--color-blue-a-400)",
    "var(--epods--color-blue-a-700)",
    "var(--epods--color-lightblue-50)",
    "var(--epods--color-lightblue-100)",
    "var(--epods--color-lightblue-200)",
    "var(--epods--color-lightblue-300)",
    "var(--epods--color-lightblue-400)",
    "var(--epods--color-lightblue-500)",
    "var(--epods--color-lightblue-600)",
    "var(--epods--color-lightblue-700)",
    "var(--epods--color-lightblue-800)",
    "var(--epods--color-lightblue-900)",
    "var(--epods--color-lightblue-a-100)",
    "var(--epods--color-lightblue-a-200)",
    "var(--epods--color-lightblue-a-400)",
    "var(--epods--color-lightblue-a-700)",
    "var(--epods--color-cyan-50)",
    "var(--epods--color-cyan-100)",
    "var(--epods--color-cyan-200)",
    "var(--epods--color-cyan-300)",
    "var(--epods--color-cyan-400)",
    "var(--epods--color-cyan-500)",
    "var(--epods--color-cyan-600)",
    "var(--epods--color-cyan-700)",
    "var(--epods--color-cyan-800)",
    "var(--epods--color-cyan-900)",
    "var(--epods--color-cyan-a-100)",
    "var(--epods--color-cyan-a-200)",
    "var(--epods--color-cyan-a-400)",
    "var(--epods--color-cyan-a-700)",
    "var(--epods--color-teal-50)",
    "var(--epods--color-teal-100)",
    "var(--epods--color-teal-200)",
    "var(--epods--color-teal-300)",
    "var(--epods--color-teal-400)",
    "var(--epods--color-teal-500)",
    "var(--epods--color-teal-600)",
    "var(--epods--color-teal-700)",
    "var(--epods--color-teal-800)",
    "var(--epods--color-teal-900)",
    "var(--epods--color-teal-a-100)",
    "var(--epods--color-teal-a-200)",
    "var(--epods--color-teal-a-400)",
    "var(--epods--color-teal-a-700)",
    "var(--epods--color-green-50)",
    "var(--epods--color-green-100)",
    "var(--epods--color-green-200)",
    "var(--epods--color-green-300)",
    "var(--epods--color-green-400)",
    "var(--epods--color-green-500)",
    "var(--epods--color-green-600)",
    "var(--epods--color-green-700)",
    "var(--epods--color-green-800)",
    "var(--epods--color-green-900)",
    "var(--epods--color-green-a-100)",
    "var(--epods--color-green-a-200)",
    "var(--epods--color-green-a-400)",
    "var(--epods--color-green-a-700)",
    "var(--epods--color-lightgreen-50)",
    "var(--epods--color-lightgreen-100)",
    "var(--epods--color-lightgreen-200)",
    "var(--epods--color-lightgreen-300)",
    "var(--epods--color-lightgreen-400)",
    "var(--epods--color-lightgreen-500)",
    "var(--epods--color-lightgreen-600)",
    "var(--epods--color-lightgreen-700)",
    "var(--epods--color-lightgreen-800)",
    "var(--epods--color-lightgreen-900)",
    "var(--epods--color-lightgreen-a-100)",
    "var(--epods--color-lightgreen-a-200)",
    "var(--epods--color-lightgreen-a-400)",
    "var(--epods--color-lightgreen-a-700)",
    "var(--epods--color-lime-50)",
    "var(--epods--color-lime-100)",
    "var(--epods--color-lime-200)",
    "var(--epods--color-lime-300)",
    "var(--epods--color-lime-400)",
    "var(--epods--color-lime-500)",
    "var(--epods--color-lime-600)",
    "var(--epods--color-lime-700)",
    "var(--epods--color-lime-800)",
    "var(--epods--color-lime-900)",
    "var(--epods--color-lime-a-100)",
    "var(--epods--color-lime-a-200)",
    "var(--epods--color-lime-a-400)",
    "var(--epods--color-lime-a-700)",
    "var(--epods--color-yellow-50)",
    "var(--epods--color-yellow-100)",
    "var(--epods--color-yellow-200)",
    "var(--epods--color-yellow-300)",
    "var(--epods--color-yellow-400)",
    "var(--epods--color-yellow-500)",
    "var(--epods--color-yellow-600)",
    "var(--epods--color-yellow-700)",
    "var(--epods--color-yellow-800)",
    "var(--epods--color-yellow-900)",
    "var(--epods--color-yellow-a-100)",
    "var(--epods--color-yellow-a-200)",
    "var(--epods--color-yellow-a-400)",
    "var(--epods--color-yellow-a-700)",
    "var(--epods--color-amber-50)",
    "var(--epods--color-amber-100)",
    "var(--epods--color-amber-200)",
    "var(--epods--color-amber-300)",
    "var(--epods--color-amber-400)",
    "var(--epods--color-amber-500)",
    "var(--epods--color-amber-600)",
    "var(--epods--color-amber-700)",
    "var(--epods--color-amber-800)",
    "var(--epods--color-amber-900)",
    "var(--epods--color-amber-a-100)",
    "var(--epods--color-amber-a-200)",
    "var(--epods--color-amber-a-400)",
    "var(--epods--color-amber-a-700)",
    "var(--epods--color-orange-50)",
    "var(--epods--color-orange-100)",
    "var(--epods--color-orange-200)",
    "var(--epods--color-orange-300)",
    "var(--epods--color-orange-400)",
    "var(--epods--color-orange-500)",
    "var(--epods--color-orange-600)",
    "var(--epods--color-orange-700)",
    "var(--epods--color-orange-800)",
    "var(--epods--color-orange-900)",
    "var(--epods--color-orange-a-100)",
    "var(--epods--color-orange-a-200)",
    "var(--epods--color-orange-a-400)",
    "var(--epods--color-orange-a-700)",
    "var(--epods--color-deeporange-50)",
    "var(--epods--color-deeporange-100)",
    "var(--epods--color-deeporange-200)",
    "var(--epods--color-deeporange-300)",
    "var(--epods--color-deeporange-400)",
    "var(--epods--color-deeporange-500)",
    "var(--epods--color-deeporange-600)",
    "var(--epods--color-deeporange-700)",
    "var(--epods--color-deeporange-800)",
    "var(--epods--color-deeporange-900)",
    "var(--epods--color-deeporange-a-100)",
    "var(--epods--color-deeporange-a-200)",
    "var(--epods--color-deeporange-a-400)",
    "var(--epods--color-deeporange-a-700)",
    "var(--epods--color-brown-50)",
    "var(--epods--color-brown-100)",
    "var(--epods--color-brown-200)",
    "var(--epods--color-brown-300)",
    "var(--epods--color-brown-400)",
    "var(--epods--color-brown-500)",
    "var(--epods--color-brown-600)",
    "var(--epods--color-brown-700)",
    "var(--epods--color-brown-800)",
    "var(--epods--color-brown-900)",
    "var(--epods--color-grey-0)",
    "var(--epods--color-grey-50)",
    "var(--epods--color-grey-100)",
    "var(--epods--color-grey-200)",
    "var(--epods--color-grey-300)",
    "var(--epods--color-grey-400)",
    "var(--epods--color-grey-500)",
    "var(--epods--color-grey-600)",
    "var(--epods--color-grey-700)",
    "var(--epods--color-grey-800)",
    "var(--epods--color-grey-900)",
    "var(--epods--color-grey-950)",
    "var(--epods--color-grey-1000)",
    "var(--epods--color-bluegrey-50)",
    "var(--epods--color-bluegrey-100)",
    "var(--epods--color-bluegrey-200)",
    "var(--epods--color-bluegrey-300)",
    "var(--epods--color-bluegrey-400)",
    "var(--epods--color-bluegrey-500)",
    "var(--epods--color-bluegrey-600)",
    "var(--epods--color-bluegrey-700)",
    "var(--epods--color-bluegrey-800)",
    "var(--epods--color-bluegrey-900)"
]