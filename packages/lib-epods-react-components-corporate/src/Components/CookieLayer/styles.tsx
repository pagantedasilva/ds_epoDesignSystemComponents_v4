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
};

export const cookieLayerContainer: StyleObject = {
    display: 'flex',
    flex: 'row',
    justifyContent: 'space-between',
    alignItems: 'end',
    width: '100%',
    maxWidth: '1200px',
    gap: '16px',
    border:'1px solid red',
    paddingTop: '24px',
    paddingRight: '16px',
    paddingBottom: '24px',
    paddingLeft: '16px',
    flexDirection: 'column',
    '@media (min-width: 768px)': {
        flexDirection: 'row',
    },
    '@media (min-width: 732px)': {
        paddingRight: '32px',
        paddingLeft: '32px',
    },
    
};

export const textSection: StyleObject = {
    color: 'white',
    maxWidth: '794px',
    border:'1px solid green'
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

export const cookiesInfoLink: StyleObject = {
    fontSize: 'var(--epods--font-size-c5)',
    lineHeight: 'var(--epods--line-height-h4)',
    fontWeight: '600 !important',
    color: 'white !important',
}


export const linkStyle: StyleObject = {
    color: 'white !important',
    fontSize: 'var(--epods--font-size-c5)',
    // lineHeight: 'var(--epods--line-height-h4)',
    lineHeight: '14px',
    fontWeight: '600',
}

export const buttonSection: StyleObject = {
    display: 'flex',
    wrap: 'nowrap',
    gap: '16px',
    justifyContent: 'right',
    border:'1px solid orange'
}

export const secondaryButton: StyleObject = {
    textWrap: 'nowrap',
}

export const primaryButton: StyleObject = {
    textWrap: 'nowrap',
}