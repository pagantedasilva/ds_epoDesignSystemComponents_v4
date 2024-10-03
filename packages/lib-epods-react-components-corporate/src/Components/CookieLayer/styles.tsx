import { StyleObject } from 'src/Themes';

export const cookieLayerContainerWrapper: StyleObject = {
    marginTop: '0px',
    marginRight: '0px',
    marginBottom: '0px',
    marginLeft: '0px',
    width: '100%',
    backgroundColor: 'var(--epods--color-corporate-primary-blue-36)',
    display: 'flex',
    flex: 'row',
    justifyContent: 'center',
    paddingTop: '24px',
    paddingRight: '32px',
    paddingBottom: '24px',
    paddingLeft: '32px',
    '@media (max-width: 732px)': {
        paddingTop: '24px',
        paddingRight: '16px',
        paddingBottom: '24px',
        paddingLeft: '16px',
    },
};

export const cookieLayerContainer: StyleObject = {
    display: 'flex',
    flex: 'row',
    justifyContent: 'center',
    alignItems: 'end',
    width: '100%',
    maxWidth: '1200px',
    '@media (max-width: 768px)': {
        flexDirection: 'column',
    },
    gap: '16px',
};

export const textSection: StyleObject = {
    color: 'white',
    maxWidth: '794px',
}

export const header: StyleObject = {
    fontSize: 'var(--epods--font-size-h3)',
    lineHeight: 'var(--epods--line-height-h4)',
    paddingBottom: 'var(--epods--space-inset-m)',
}

export const text: StyleObject = {
    fontSize: 'var(--epods--font-size-c5)',
    lineHeight: 'var(--epods--line-height-h4)',
}

export const linkStyle: StyleObject = {
    color: 'white !important',
    fontSize: 'var(--epods--font-size-c5)',
    // lineHeight: 'var(--epods--line-height-h4)',
    lineHeight: '14px',
    fontWeight: '600',
}

export const buttonSection: StyleObject = {
    minWidth: '200px',
    display: 'flex',
    wrap: 'nowrap',
    gap: '16px',
    justifyContent: 'right'
}

export const secondaryButton: StyleObject = {
    minWidth: '110px',
}

export const primaryButton: StyleObject = {
}