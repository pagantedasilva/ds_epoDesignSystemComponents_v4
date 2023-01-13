// import { styled, StyletronComponent } from 'styletron-react';
// import {
//     marginSize,
//     paddingSize,
// } from '../../Utilities/utils/Theming';

// const grid = 8;

// export const Aside: StyletronComponent<any> = styled('aside', {
//     overflowY: 'hidden',
//     display: 'flex',
//     flexDirection: 'column',
//     color: 'var(--epods--color-grey-950)',
//     height: '100%',
//     ...paddingSize('0', `${grid}px`, '0', `${grid}px`),
// });

// export const DragDropWrapper: StyletronComponent<any> = styled('aside', {
//     display: 'flex',
//     flexDirection: 'column',
// });

// export const DragDropContainer: StyletronComponent<any> = styled('aside', {
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'center',
// });

// export const Wrapper: StyletronComponent<any> = styled('div', {
//     display: 'flex',
//     flexDirection: 'row',

//     ':first-child': {
//         borderBottom: '1px solid var(--epods--color-bluegrey-100)',
//         ...marginSize('0', '0', '24px', '0'),
//     }
// });

// export const StyledHeading: StyletronComponent<any> = styled('h2', {
//     color: 'var(--epods--color-text-primary)',
//     borderBottom: '1px solid var(--epods--color-bluegrey-100)',
//     paddingBottom: '18px',
//     marginTop: '0',
//     marginBottom: '18px',
// });

// export const getPinnedListStyle = (isDraggingOver: any) => {
//     return {
//         background: isDraggingOver ? 'var(--epods--color-blue-50)' : 'var(--epods--color-bg)',
//         padding: grid,
//         display: 'flex',
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//     };
// };

// export const getListStyle = (isDraggingOver: any) => {
//     return {
//         background: isDraggingOver ? 'var(--epods--color-blue-50)' : 'var(--epods--color-bg)',
//         padding: grid,
//         height: '690px',
//     };
// };

// export const getItemStyle = (isDragging: any, draggableStyle: any) => {
//     return {
//         padding: grid,
//         margin: `0 0 ${grid}px 0`,
//         gap: '16px',
//         width: 80,
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         border: isDragging && '1px solid var(--epods--color-border)',
//         backgroundColor: 'var(--epods--color-bg)',
//         borderRadius: 'var(--epods--border-radius)',
//         ...draggableStyle,
//     };
// };

// export const ItemLabel: StyletronComponent<any> = styled('div', {
//     color: 'var(--epods--color-text-primary)',
// });

// export const StyledFooter: StyletronComponent<any> = styled('div', {
//     position: 'fixed',
//     bottom: '0',
//     left: '0',
//     right: '0',
//     height: '56px',
//     borderTop: '1px solid var(--epods--color-bluegrey-100)',
// });

// export const FooterLinkWrapper: StyletronComponent<any> = styled('div', {
//     display: 'flex',
//     alignItems: 'center',
//     height: '100%',
//     ...paddingSize('0', `16px`, '0', `16px`),
//     backgroundColor: 'var(--epods--color-bg)',
// });