import React from 'react';

import { DocsContainer } from '@storybook/addon-docs/blocks';
import { Canvas, ArgsTable, Title, Subtitle, Description, PRIMARY_STORY, Stories, Story, Source, Wrapper, Props } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../Utilities/utils/Storybook/Customs';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { BaseProvider, Theme, useStyletron } from '../../Themes/';
import { Button, ButtonProps } from '../../Components/Button';
import { H1, H2, H3, H4, H5, Label, Paragraph, C6 } from '../../Components/Typography';
import { Drawer } from '../../Components/Drawer';
import { Dialog } from '../../Components/Dialog';
//import { TreeElement } from './DocsNavigation';
import { SidebarMenu } from './DocsExamplesSidebar';
import { HeaderElement } from './DocsHeader';
import { FullProps } from './DocsApi';
import { DecoratorProvider, useDecorator } from './decoratorContext'
import { breakpoint3, capitalizeFirstLetter, ComponentInfo, ExampleItem } from './_helpers';
import { Container } from '../../Lib/Container';

const engine = new Styletron({ prefix: 'epo-docs-' });

export const Decorator = (Primary: any, ArgsTable: any, PRIMARY_STORY: any, examplesJson: any, infoDescription: any, argTypes: any) => {
    return {
        docs: {
            container: ({ children, context }: any) => (
                <DocsContainer context={context}>
                    <StyletronProvider value={engine}>
                        <BaseProvider theme={Theme}>
                            {children}
                        </BaseProvider>
                    </StyletronProvider>
                </DocsContainer>
            ),
            page: () => {
                return (<DecoratorProvider>
                    <style>{playgroundStyles}</style>
                    <Layout Primary={Primary} ArgsTable={ArgsTable} PRIMARY_STORY={PRIMARY_STORY} examplesJson={examplesJson} infoDescription={infoDescription} argTypes={argTypes} />
                </DecoratorProvider>)
            },
        }
    }
}


export const Layout = ({ Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes }: any) => {
    const { state } = useDecorator()
    const { dispatch } = useDecorator();
    const [css]: any = useStyletron();
    //const [isCollapsed, setIsCollapsed] = React.useState(true);
    const [openStory, setOpenStory] = React.useState<any>(false);

    const [size, setSize] = React.useState(0);
    const [size2, setSize2] = React.useState(0);

    const infoPanelDisplay = () => {
        console.log((size2 < breakpoint3))
        if (size2 < breakpoint3) {
            return {
                position: "aboslute",
                right: "0",
                height: "100%",
            }
        }
    }
    console.log(state)

    return (
        <div data-themeswitcher="theme-switcher-control" className="vh-100 w-100 overflow-hidden text-primary light">
            <Container definition={[]} className="docstable fullArgs mx-auto h-100 d-flex flex-column"
                onChange={(_vars: any, _size: any) => {
                    _size != size && setSize(_size);
                }}>

                {/** HEADER */}
                <div className="" style={{ zIndex: 2 }} >
                    <HeaderElement componentName={infoDescription.name} /* onGlobalMenu={() => setIsCollapsed(!isCollapsed)} */
                        mode={infoDescription.mode} infoDescription={infoDescription} examplesJson={examplesJson} />
                </div>

                {/** MAIN AREA */}
                <div className={"d-flex h-100 overflow-hidden flex-grow-1 " + css({backgroundColor: '#f8f9fa'})}>

                    {/** EXAMPLES SIDEBAR */}
                    {/* <div className={`${state.page !== 'examples' ? 'd-none' : ''} bg-color h-100`} style={{ zIndex: "2" }} >
                        <SidebarMenu size={size} examplesJson={examplesJson} infoDescription={infoDescription} />
                    </div> */}

                    {/** EXPERIMENTAL MODE PAGE */}
                    {infoDescription.mode == 'page' &&
                        <div className={`bg-color h-100`} style={{ zIndex: "2" }} >
                            <div style={{ width: '300px' }}>
                                {/* <TreeElement /> */}
                            </div>
                        </div>
                    }

                    {/** BODY */}
                    <div className='d-flex flex-grow-1 bord er bord er-light border-left-0' style={{ zIndex: "1", maxWidth: "100%" }}>
                        <div className={`bg-body w-100 m-s d-flex position-relative`}>

                            {/** OVERRIDES PAGE */}
                            {state.page == 'overrides' &&
                                <div className={`h-100 flex-grow-1 section-overrides`}>
                                    {infoDescription.overridesID && infoDescription.overridesID}
                                </div>
                            }

                            {/** NOT OVERRIDES PAGES */}
                            {state.page !== 'overrides' &&
                                <Container className={`p-m scrollable-y flex-grow-1 border border-light rounded bg  position-abso lute w-100 h-100`}
                                    onChange={(_vars: any, _size: any) => {
                                        _size != size2 && setSize2(_size);
                                    }}>
                                   {/*  <h2 className="mt-m">
                                        {capitalizeFirstLetter(state.page)}
                                    </h2> */}

                                    {/** HOME */}
                                    <div className={state.page !== 'playground' ? 'd-none' : 'section-playground'}>
                                        <ComponentInfo infoDescription={infoDescription} />
                                        <Subtitle />
                                        <Description />
                                        {infoDescription.mode == 'page' && ArgsTable}
                                        {infoDescription.mode != 'page' && <Primary />}
                                        {infoDescription.mode != 'page' && <ArgsTable story={PRIMARY_STORY} />}
                                    </div>

                                    {/** API */}
                                    <div className={`container-fluid ${state.page !== 'API' ? 'd-none' : 'section-API'}`}>
                                        {/* <Props /> */}
                                        <FullProps argTypes={argTypes} />
                                    </div>

                                    {/** EXAMPLES */}
                                    <div className={`container-fluid ${state.page !== 'examples' ? 'd-none' : 'section-examples'}`}>
                                        {/* <ButtonGroup theme="toggle">
                                                                {examplesJson && examplesJson.map((examplesProps: any, i: number) => (
                                                                    <Button key={i} startEnhancer={<examplesProps.icon size="small" color="var(--epods--color-text-button-toggle)" />} />
                                                                ))}
                                                                <Button >
                                                                    asdf
                                                                </Button>
                                                            </ButtonGroup> */}
                                        <Label>Legend:</Label>
                                        <p><span className={`info table-tag mb-0`} >Basic</span>: Basic examples directly from properites</p>
                                        <p><span className={`info table-tag mb-0`} >Full code</span>: Third-party imports, events managements...</p>
                                        <p><span className={`info table-tag mb-0`} >Pattern</span>: Placing components withing HTML layouts using the DS CSS-Framework</p>

                                        {examplesJson && examplesJson.map((examplesProps: any, i: number) => (
                                            <div key={i} className={state.section == examplesProps.group || state.section == 'all' ? '' : 'd-none'}>
                                                <div className="mt-xl">
                                                    <H3 className="mb-s d-flex align-items-end" >
                                                        {<examplesProps.icon size="large" color="var(--epods--color-text-primary)" />}
                                                        <span className="ml-s">{examplesProps.group}:</span>
                                                    </H3>
                                                    <span className="hr mb-s" />
                                                </div>
                                                <div className="row">
                                                    {examplesProps.examples.map((exampleProps: any, j: number) => {
                                                        return (<ExampleItem containerSize={size2} key={i + j} {...exampleProps} onOpenStory={(url: string) => { setOpenStory(url) }} />)
                                                    })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Container>
                            }

                            {/** CHANELOG AND INFO PANELS */}
                            {(state.changelog || state.info) &&
                                <div
                                    style={{ ...infoPanelDisplay() } as any}
                                    className={`p-m ml-s scrollable-y border-left border-light d-flex flex-column flex-sh rink-0 border border-light rounded bg p-abs olute w-10 0`}>
                                    {state.info && <div style={{ width: '250px' }}>
                                        <H3>Info</H3>
                                        <span className="hr mx-xs" />
                                        <div className="d-flex">
                                            <Label size="mini" className="mr-xs">Version:</Label>
                                            <Paragraph size="mini"><span className="table-tag info ml-s">{infoDescription.version}</span></Paragraph>
                                        </div>
                                        <div className="d-flex">
                                            <Label size="mini" className="mr-xs">Category:</Label>
                                            <Paragraph size="mini">{infoDescription.category}</Paragraph>
                                        </div>
                                        <div className="d-flex">
                                            <Label size="mini" className="mr-xs">Type:</Label>
                                            <Paragraph size="mini">{infoDescription.type}</Paragraph>
                                        </div>
                                        {infoDescription.based && <div className="d-flex">
                                            <Label size="mini" className="mr-xs">Based on:</Label>
                                            <Paragraph size="mini">{infoDescription.based} component</Paragraph>
                                        </div>}

                                        {infoDescription.usedby && <>
                                            <H5 className="mt-m">Used by:</H5>
                                            <ul>
                                                {infoDescription.usedby.map((item: any, j: number) => {
                                                    return (<li key={j}><Paragraph size="mini" className="mb-s">{item}</Paragraph></li>)
                                                })}
                                            </ul>
                                        </>}

                                        {infoDescription.uses && <>
                                            <H5 className="mt-m">Uses:</H5>
                                            <ul>
                                                {infoDescription.uses.map((item: any, j: number) => {
                                                    return (<li key={j}><Paragraph size="mini" className="mb-s">{item}</Paragraph></li>)
                                                })}
                                            </ul>
                                        </>}
                                    </div>}
                                    {state.changelog && <div className={state.info ? 'mt-l pt-m' : ''} style={{ width: '250px' }}>
                                        <H3>Change log</H3>
                                        <span className="hr mx-xs" />

                                        {infoDescription.changelog.map((item: any, j: number) => {
                                            return (<C6 key={j} className="mb-s">
                                                <span className="table-tag info mr-s">{item.type}</span>
                                                <span className="table-tag info mr-s">{item.version}</span>
                                                {item.description}
                                            </C6>)
                                        })}
                                    </div>}
                                </div>}
                        </div>
                    </div>
                </div>
            </Container>
            {/* <Drawer noLateralMargins isOpen={!isCollapsed} anchor={"left"} offset="60px" closeable={false} onBackdropClick={() => setIsCollapsed(true)} size="auto">
                <div style={{ width: '300px' }}>
                    <TreeElement />
                </div>
            </Drawer> */}
            <Dialog layout='full' isOpen={!!openStory} onClose={() => setOpenStory(false)} closeable className={css({ marginTop: '60px' })}>
                <iframe src={openStory} className="w-100 h-100 border-0"></iframe>
            </Dialog>
        </div >
    )
}
