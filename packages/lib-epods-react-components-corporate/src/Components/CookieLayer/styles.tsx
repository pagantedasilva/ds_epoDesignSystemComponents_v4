import { StyleObject } from 'src/Themes';

export const cookieLayerContainerWrapper: StyleObject = {
    width: '100%',
    backgroundColor: 'var(--epods--color-corporate-primary-blue-36)',
    display: 'flex',
    flex: 'row',
    justifyContent: 'center',
    paddingTop: '48px',
    paddingRight: '0px',
    paddingBottom: '48px',
    paddingLeft: '0px',
    gap: '32px',
    '@media (max-width: 1200px)': {
        paddingTop: '48px',
        paddingRight: '48px',
        paddingBottom: '48px',
        paddingLeft: '48px',
    },
    '@media (max-width: 768px)': {
        paddingTop: '0px',
        paddingRight: '32px',
        paddingBottom: '32px',
        paddingLeft: '32px',
    },
};

export const cookieLayerContainer: StyleObject = {
    display: 'flex',
    flex: 'row',
    justifyContent: 'center',
    width: '100%',
    maxWidth: '1200px',
    '@media (max-width: 768px)': {
        flexDirection: 'column',
    },
};