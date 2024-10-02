import React from 'react';
import Markdown from 'markdown-to-jsx';

export const  MdPreview = ({page}) =>  {
    return (
        <div className="container">
            <Markdown>
                {page as any}
            </Markdown>
        </div>
    );
}