import React from 'react';
import Markdown from 'markdown-to-jsx';

export const  MdPreview = ({page}) =>  {
    return (
        <div className="container_md_docs w-lg-16-24 mx-auto">
            <Markdown>
                {page as any}
            </Markdown>
        </div>
    );
}