import React, { useState, useEffect } from 'react';

import Markdown from 'markdown-to-jsx';
import Handover_documentation from './markdown/Handover_documentation.md';
import Migration_guide from './markdown/Migration_guide.md';
import './style.scss';

export default {
    title: 'Documentation/Test',
    argsType: {},
    parameters: {
      docs: {
        description: {
          component: '',
        },
      },
    },
  };

const  App = ({page}) =>  {
    return (
        <div className="container">
            <Markdown>
                {page as any}
            </Markdown>
        </div>
    );
}

export const HandoverDocumentation = () => {
    return <App page={Handover_documentation} />
}
export const MigrationGuide = () => {
    return <App page={Migration_guide} />
}