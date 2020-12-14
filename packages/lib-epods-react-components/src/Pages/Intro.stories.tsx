import React from 'react'
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';

const engine = new Styletron({ prefix: 'epo-button-' });

const Story = () => (
    <StyletronProvider value={engine}>
        <h1>Welcome to EPO DS</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum explicabo distinctio cum modi maxime molestias quidem vel ipsam est, sit nam molestiae iusto recusandae nobis velit similique reiciendis iste perferendis.</p>
    </StyletronProvider>
)

export default {
    title: 'Intro',
}

export const Home = Story.bind({});
