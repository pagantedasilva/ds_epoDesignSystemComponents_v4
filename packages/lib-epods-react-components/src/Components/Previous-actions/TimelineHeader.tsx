import { styled } from 'styletron-react';

export default styled('div',{
    backgroundColor:'${props => props.theme.epo.colors.baseWhite}',
    display: 'flex',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    padding: '19px 16px 19px 16px',

    '& > h2.label & > h3.label' : {
      padding: '${props => props.theme.epo.spacing.small} ${props => props.theme.epo.spacing.extraSmall}',
      fontWeight: 'bold'
    },

    '& > h3.label' : {
      fontSize: '${props => props.theme.epo.fontSize.big}'
    }
  }
);
