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
    gap: '16px',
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
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'end',
    width: '100%',
    maxWidth: '1200px',
    '@media (max-width: 768px)': {
        flexDirection: 'column',
    },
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
    lineHeight: 'var(--epods--line-height-h4)',
}

export const buttonSection: StyleObject = {
}

export const secondaryButton: StyleObject = {
}

export const primaryButton: StyleObject = {
}