// import * as React from 'react';
// import { Draggable, Droppable, DragDropContext } from 'react-beautiful-dnd';

// import { IDummyProps } from './types';
// import { getItemStyle, getListStyle } from './styles';

// const getItems = (count: number) =>
//     Array.from({ length: count }, (v, k) => k).map(k => ({
//         id: `item-${k}`,
//         content: `item ${k}`
//     }));

// const reorder = (list: Iterable<any> | ArrayLike<any>, startIndex: number, endIndex: number) => {
//     const result = Array.from(list);
//     const [removed] = result.splice(startIndex, 1);
//     result.splice(endIndex, 0, removed);

//     return result;
// };


// export const View = React.forwardRef((props: IDummyProps, ref: any) => {
//     const { direction, ...rest } = props;
//     const [state, setState] = React.useState({ items: getItems(10) });

//     const onDragEnd = (result: { source: any; destination: any; }) => {
//         const { source, destination } = result;

//         if (!destination || destination.index === source.index) {
//             return;
//         }
//         const items = reorder(state.items, source.index, destination.index);
//         setState({ items });
//     }

//     return (
//         <div style={{ width: 'fit-content' }}>
//             <DragDropContext onDragEnd={onDragEnd}>
//                 <Droppable droppableId="droppable" direction={direction}>
//                     {(provided: { droppableProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; innerRef: React.LegacyRef<HTMLDivElement> | undefined; placeholder: string | number | boolean | {} | React.ReactElement<any, string | React.JSXElementConstructor<any>> | React.ReactNodeArray | React.ReactPortal | null | undefined; }, snapshot: { isDraggingOver: any; }) => (
//                         <div
//                             {...provided.droppableProps}
//                             ref={provided.innerRef}
//                             style={getListStyle(snapshot.isDraggingOver, direction)}
//                         >
//                             {state.items.map((item, index) => (
//                                 <Draggable key={item.id} draggableId={item.id} index={index}>
//                                     {(provided: { innerRef: React.LegacyRef<HTMLDivElement> | undefined; draggableProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; dragHandleProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; }, snapshot: { isDragging: any; }) => (
//                                         <div
//                                             ref={provided.innerRef}
//                                             {...provided.draggableProps}
//                                             {...provided.dragHandleProps}
//                                             style={getItemStyle(
//                                                 snapshot.isDragging,
//                                                 provided.draggableProps.style,
//                                                 direction
//                                             )}
//                                         >
//                                             {item.content}
//                                         </div>
//                                     )}
//                                 </Draggable>
//                             ))}
//                             {provided.placeholder}
//                         </div>
//                     )}
//                 </Droppable>
//             </DragDropContext>
//         </div>
//     );
// });
