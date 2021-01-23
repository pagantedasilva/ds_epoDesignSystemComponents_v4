import { drawerCloseStyle, drawerBodyStyle } from './styles';

export const overrides = (props: any) => {
    return {
        Close: {
            style: drawerCloseStyle(props) as {},
        },
        DrawerBody: {
            style: drawerBodyStyle,
        },
        Root: {
            style: {
                zIndex: 99,
            },
        },
    }
}