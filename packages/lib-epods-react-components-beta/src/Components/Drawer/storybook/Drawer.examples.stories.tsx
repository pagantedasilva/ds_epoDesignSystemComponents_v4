import React, { useState } from 'react'
import { FormControl } from '../../Form-control';
import { DocDrawer as Drawer, IPropTypes } from './DrawerDoc'
import '@epo/css-framework-alpha/lib/index.min.css'
import { Button } from '../../Button';
import { DrawerSubtitle, DrawerTitle } from '..';

export default {
    title: 'Components/Overlays/Drawer',
    component: Drawer,
    decorators:  [(Story) => <div style={{ backgroundColor: "#f2f2f2", height: '100vh', margin: '-1em'}}><Story/></div>],
    parameters: {
        docs: {
            source: {
                type: 'code'
            },
        }
    }
}

export const DrawerTop = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
    return (
            <div>
            <Button
                spacing="m-m"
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
                spacing="m-m"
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
                spacing="m-m"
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
                spacing="m-m"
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
                spacing="m-m"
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