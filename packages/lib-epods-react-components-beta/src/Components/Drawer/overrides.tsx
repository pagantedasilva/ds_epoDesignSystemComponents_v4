import { drawerCloseStyle, drawerBodyStyle } from './styles';
import { Delete } from 'baseui/icon';
import React from 'react';
import { useStyletron } from 'baseui';

export const overrides = (props: any) => {
    return {
        Close: {
			component: ({ onClick }: any) => {
				const onKeyPress = (e: any) => {
					const enterOrSpace =
						e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
					if (enterOrSpace) {
						e.preventDefault();
						onClick(e);
					}
                };
                
	            const [css, theme] = useStyletron();
				return (
					<div  role="button" className={css(drawerCloseStyle(props, theme))} tabIndex={0} onClick={onClick} onKeyPress={onKeyPress} aria-label="Close icon">
						<Delete color="var(--epods--color-grey-950)" />
					</div>
				);
			},
        },
        DrawerBody: {
            style: ({$theme}: any) => {
                return {
                    ...drawerBodyStyle(props, $theme),
                }
            }
        },
        DrawerContainer: {
          style: () => ({
            boxShadow: "0px 8px 16px 0px rgba(94, 124, 143,0.3)"
          })
        },
        Root: {
            style: {
                zIndex: props.zIndex || 99,
            },
        },
    }
}




