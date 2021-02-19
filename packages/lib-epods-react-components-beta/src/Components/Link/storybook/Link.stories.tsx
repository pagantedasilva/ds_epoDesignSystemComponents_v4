import React from 'react'

import { DocLink as Link, IPropTypes } from './LinkDoc'
import '@epo/css-framework-alpha/lib/index.min.css'


export default {
    title: 'Navigation/Link',
    component: Link,
    parameters: {
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
              // type: 'code' // It shows all code of story not only the button definition
            },
            description: { 
                component: 'Linkes are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.' 
            } 
        }
    }
}

export const Info = (args: IPropTypes) => (
    <>
        <Link {...args} className="m-s" data-attr="test-attr" aria-attr="test-attr" tabindex="1" >Link to nowhere</Link>
    </>
)

export const Icons = (args: IPropTypes) => (
	<p>
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} />{' '} adipisicing elit. 
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} iconBefore="open_in_new" /> adipisicing elit. 
		Lorem ipsum dolor sit amet consectetur, <Link url={'#'} label={'Link text'} iconAfter="open_in_new" /> adipisicing elit.
	</p>
)
