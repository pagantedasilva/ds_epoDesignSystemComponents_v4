// const grid = 8;

// export const getItemStyle = (isDragging: any, draggableStyle: any, direction: string | undefined) => {
//     return {
//         padding: grid * 2,
//         margin: direction === 'horizontal' ? `0 ${grid}px 0 0` : `0 0 ${grid}px 0`,
//         width: direction === 'horizontal' ? 80 : 250,
//         border: isDragging && '1px solid var(--epods--color-border)',
//         backgroundColor: 'white',
//         borderRadius: 'var(--epods--border-radius)',
//         ':hover': {
//             backgroundColor: 'red',
//         },
//         ...draggableStyle,
//     };
// };
// export const getListStyle = (isDraggingOver: any, direction: string | undefined) => {
//     return {
//         background: isDraggingOver ? 'var(--epods--color-blue-50)' : 'white',
//         border: isDraggingOver ? '1px dashed var(--epods--color-blue-a-700)' : '1px solid var(--epods--color-border)',
//         borderRadius: 'var(--epods--border-radius)',
//         padding: grid,
//         width: direction === 'horizontal' ? 'inherit' : 270,
//         display: direction === 'horizontal' ? 'flex' : 'block',
//         overflow: 'auto',
//         ':hover': {
//             background: 'red',
//         },
//     };
// };
