import React, { useState } from 'react'
import MemoDrawer, { DocDrawer as Drawer, IPropTypes } from './DrawerDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { DrawerSubtitle, DrawerTitle } from '..';
import { Button } from '../../Button';

export default {
    title: 'Overlays/Drawer',
    component: Drawer,
    argTypes: {
        isOpen:     { table: { category: 'Options' } },
        anchor:     { table: { category: 'Options' } },
        closeable:  { table: { category: 'Options' } },
        size:       { table: { category: 'Options' } },
        offset:     { table: { category: 'Options' } },
        zIndex:     { table: { category: 'Options' } },
        children:   { table: { category: 'Content' } },
        maintitle:  { table: { category: 'Content' } },
        subtitle:   { table: { category: 'Content' } },
        showBackdrop:     { table: { category: 'Options' } },
        onBackdropClick:  { table: { category: 'Events' }, action: 'onBackdropClick' },
        onClose:          { table: { category: 'Events' }, action: 'onClose' },
        onEscapeKeyDown:  { table: { category: 'Events' }, action: 'onEscapeKeyDown' },
        'aria-attrs': { table: { category: 'Generic attributes' } },
        'data-attra': { table: { category: 'Generic attributes' } },
        id: { table: { category: 'Generic attributes' } },
        className: { table: { category: 'Generic attributes' } },
        HtmlKey: { table: { category: 'Generic attributes' } },
        HtmlRef: { table: { category: 'Generic attributes' } },
        HtmlTitle: { table: { category: 'Generic attributes' } },
    },
    decorators:  [(Story) => <div style={{ backgroundColor: "#f2f2f2", height: '100vh', margin: '-1em'}}><Story/></div>],
    parameters: {
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
                type: 'code' // It shows all code of story not only the Drawer definition
            },
            description: {
                // component: ''
            }
        }
    }
}

export const Info = ({ ...args }: IPropTypes) => (
    <Drawer {...args} maintitle="hola" subtitle="adios">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
    </Drawer>
)

export const DrawerTop = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
    return (
            <div>
            <Button
                className="m-m"
                onClick={() => {
                    setOpenDrawer(true);
                }}
            >
                Open Drawer
            </Button>
            <Drawer {...args}
                showBackdrop={false}
				anchor="top"
                isOpen={openDrawer}
                onClose={() => {
                    setOpenDrawer(false);
                }}
            >
                <DrawerTitle>Title</DrawerTitle>
                <DrawerSubtitle>Subtitle</DrawerSubtitle>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
            </Drawer>
        </div>
    )
}

export const DrawerBottom = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
    return (
            <div>
            <Button
                className="m-m"
                onClick={() => {
                    setOpenDrawer(true);
                }}
            >
                Open Drawer
            </Button>
            <Drawer {...args}
                showBackdrop={false}
				anchor="bottom"
                isOpen={openDrawer}
                onClose={() => {
                    setOpenDrawer(false);
                }}
            >
                <DrawerTitle>Title</DrawerTitle>
                <DrawerSubtitle>Subtitle</DrawerSubtitle>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
            </Drawer>
        </div>
    )
}



export const DrawerRight = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
    return (
            <div>
            <Button
                className="m-m"
                onClick={() => {
                    setOpenDrawer(true);
                }}
            >
                Open Drawer
            </Button>
            <Drawer {...args}
                showBackdrop={false}
				anchor="right"
                isOpen={openDrawer}
                onClose={() => {
                    setOpenDrawer(false);
                }}
            >
                <DrawerTitle>Title</DrawerTitle>
                <DrawerSubtitle>Subtitle</DrawerSubtitle>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
            </Drawer>
        </div>
    )
}

export const DrawerLeft = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
    return (
<div>
    <Button
        className="m-m"
        onClick={() => {
            setOpenDrawer(true);
        }}
    >
        Open Drawer
    </Button>
    <Drawer {...args}
        showBackdrop={false}
        anchor="left"
        isOpen={openDrawer}
        onClose={() => {
            setOpenDrawer(false);
        }}
    >
        <DrawerTitle>Title</DrawerTitle>
        <DrawerSubtitle>Subtitle</DrawerSubtitle>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
    </Drawer>
</div>
    )
}


export const DrawerOffset = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
    return (
            <div>
            <Button
                className="m-m"
                onClick={() => {
                    setOpenDrawer(true);
                }}
            >
                Open Drawer
            </Button>
            <Drawer {...args}
                showBackdrop={false}
                anchor="left"
                offset="100px"
                isOpen={openDrawer}
                onClose={() => {
                    setOpenDrawer(false);
                }}
            >
                <DrawerTitle>Title</DrawerTitle>
                <DrawerSubtitle>Subtitle</DrawerSubtitle>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
            </Drawer>
        </div>
    )
}