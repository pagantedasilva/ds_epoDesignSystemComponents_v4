import React from 'react'

import MemoDrawer, { DocDrawer as Drawer, IPropTypes } from './DrawerDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { DrawerSubtitle, DrawerTitle } from '..';

export default {
    title: 'Components/Overlays/Drawer',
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
    },
    decorators:  [(Story) => <div style={{ backgroundColor: "#f2f2f2", height: '100vh', margin: '-1em'}}><Story/></div>],
    parameters: {
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
                // type: 'code' // It shows all code of story not only the Drawer definition
            },
            description: {
                component: 'Drawers provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.'
            }
        }
    }
}

export const Info = ({ ...args }: IPropTypes) => (
    <Drawer {...args} maintitle="hola" subtitle="adios">
        <p>Content</p>
        <hr />
        <DrawerTitle>Title</DrawerTitle>
        <DrawerSubtitle>Subtitle</DrawerSubtitle>
        <hr />
        <h1>Title</h1>
        <h2>Subtitle</h2>
        <dl>
            <dt>Coffee Black:</dt>
            <dd>Lorem ipsum dolor sit amet, consectetur adipiscing elit</dd>
            <dt>Milk:</dt>
            <dd>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</dd>
        </dl>
    </Drawer>
)