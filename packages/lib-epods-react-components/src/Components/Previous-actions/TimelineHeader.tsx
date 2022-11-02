import { styled } from 'styletron-react';

export default styled('div',{
    backgroundColor:'var(--epods--color-grey-0)',
    display: 'flex',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    padding: '19px 16px 19px 16px',

    '& > h2.label & > h3.label' : {
      padding: '8px 4px',
      fontWeight: 'bold'
    },

    '& > h3.label' : {
      fontSize: '16px'
    }
  }
);
