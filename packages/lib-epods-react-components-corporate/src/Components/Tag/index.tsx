import React from 'react';
import { TagPropsBase } from './types';
//*/ Develop
import { Tag as BaseTag } from '../../../../lib-epods-react-components/src/Components/Tag';
/*/
//Build
import { Tag as BaseTag } from '@epo/ epods-react-components/lib/Components/Tag';
//*/

export type TagProps = TagPropsBase & React.ComponentPropsWithRef<'span'>

export const Tag = React.forwardRef((props: TagProps, ref) => {
	const { children, theme = 'light', outline = false, ...rest } = props

	const _theme = {
		light: {
			customColor: '#DFE5E9',
			hoverColor: '#DFE5E9',
			activeColor: '#DFE5E9',
			textColor: '#333',
		},
		dark: {
			customColor: '#738296',
			hoverColor: '#738296',
			activeColor: '#738296',
			textColor: '#FFF',
		}
	}

	const _outline = outline
		? theme == 'light'
			? { boxShadow: '0 0 0px 1px #333' }
			: { boxShadow: '0 0 0px 1px #FFF' }
		: {}

	return (<BaseTag {...rest} ref={ref} {..._theme[theme]} overrides={{
		Root: {
			style: {
				..._outline
			}
		}
	}}>
		{children}
	</BaseTag>)
})