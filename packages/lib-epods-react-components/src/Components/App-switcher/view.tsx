// import * as React from 'react';
// //import { Draggable, Droppable, DragDropContext } from 'react-beautiful-dnd';

// import { MIcon } from '../Icon';
// import { Link } from '../Link';
// import { IDummyProps } from './types';
// import { Aside, DragDropWrapper, DragDropContainer, Wrapper, StyledHeading, getItemStyle, ItemLabel, getPinnedListStyle, getListStyle, StyledFooter, FooterLinkWrapper } from './styles';

// const getItems = (count: number, offset = 0) =>
//     Array.from({ length: count }, (v, k) => k).map(k => ({
//         id: `item-${k + offset}-${new Date().getTime()}`,
//         content: `App ${k + 1 + offset}`
//     }));

// const reorder = (list: Iterable<any> | ArrayLike<any>, startIndex: number, endIndex: number) => {
//     const result = Array.from(list);
//     const [removed] = result.splice(startIndex, 1);
//     result.splice(endIndex, 0, removed);

//     return result;
// };

// /* const move = (source: Iterable<unknown> | ArrayLike<unknown>, destination: Iterable<unknown> | ArrayLike<unknown>, droppableSource: { index: number; droppableId: string | number; }, droppableDestination: { index: number; droppableId: string | number; }) => {
//     const sourceClone = Array.from(source);
//     const destClone = Array.from(destination);
//     const [removed] = sourceClone.splice(droppableSource.index, 1);

//     destClone.splice(droppableDestination.index, 0, removed);

//     const result = {};
//     result[droppableSource.droppableId] = sourceClone;
//     result[droppableDestination.droppableId] = destClone;

//     return result;
// }; */

// export const View = React.forwardRef((props: IDummyProps, ref: any) => {
//     const [state, setState] = React.useState([getItems(3), getItems(3, 3), getItems(3, 6), getItems(3, 9)]);
//     const [pinnedState, setPinnedState] = React.useState([getItems(2, 12)]);


//     /*  const onDragEnd = (result: { source: any; destination: any; }) => {
//          const { source, destination } = result;
 
//          // dropped outside the list
//          if (!destination) {
//              return;
//          }
//          const sInd = +source.droppableId;
//          const dInd = +destination.droppableId;
 
//          if (sInd === dInd) {
//              const items = reorder(state[sInd], source.index, destination.index);
//              const newState = [...state];
//              newState[sInd] = items;
//              setState(newState);
 
//              const pinnedItems = reorder(pinnedState[sInd], source.index, destination.index);
//              const newPinnedState = [...pinnedState];
//              newState[sInd] = pinnedItems;
//              setState(newPinnedState);
//          } else {
//              const result = move(state[sInd], state[dInd], source, destination);
//              const newState = [...state];
//              newState[sInd] = result[sInd];
//              newState[dInd] = result[dInd];
 
//              setState(newState.filter(group => group.length));
 
//              const pinnedResult = move(pinnedState[sInd], pinnedState[dInd], source, destination);
//              const newPinnedState = [...pinnedState];
//              newPinnedState[sInd] = pinnedResult[sInd];
//              newPinnedState[dInd] = pinnedResult[dInd];
 
//              setPinnedState(newPinnedState.filter(group => group.length));
//          }
//      } */

//     return (
//         <Aside>
//             <div className="pb-m pt-0 px-m">
//                 <StyledHeading className="h3">
//                     Apps and services
//                 </StyledHeading>
//             </div>
//             {/*             <DragDropWrapper>
//                 <DragDropContainer>
//                     <DragDropContext onDragEnd={onDragEnd}>
//                         <Wrapper>
//                             {pinnedState.map((el, ind) => (
//                                 <Droppable key={ind} droppableId={`${ind}`}>
//                                     {(provided: { innerRef: React.LegacyRef<HTMLDivElement> | undefined; droppableProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; placeholder: string | number | boolean | {} | React.ReactElement<any, string | React.JSXElementConstructor<any>> | React.ReactNodeArray | React.ReactPortal | null | undefined; }, snapshot: { isDraggingOver: any; }) => (
//                                         <div
//                                             ref={provided.innerRef}
//                                             style={getPinnedListStyle(snapshot.isDraggingOver)}
//                                             {...provided.droppableProps}
//                                         >
//                                             {el.map((item, index) => (
//                                                 <Draggable
//                                                     key={item.id}
//                                                     draggableId={item.id}
//                                                     index={index}
//                                                 >
//                                                     {(provided: { innerRef: React.LegacyRef<HTMLDivElement> | undefined; draggableProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; dragHandleProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; }, snapshot: { isDragging: any; }) => (
//                                                         <div
//                                                             ref={provided.innerRef}
//                                                             {...provided.draggableProps}
//                                                             {...provided.dragHandleProps}
//                                                             style={getItemStyle(
//                                                                 snapshot.isDragging,
//                                                                 provided.draggableProps.style
//                                                             )}
//                                                         >
//                                                             <MIcon
//                                                                 icon="apps"
//                                                                 size="var(--epods--icon-size-large)"
//                                                                 color="var(--epods--color-text-primary)"
//                                                                 title={item.content}
//                                                             />
//                                                             <ItemLabel>{item.content}</ItemLabel>

//                                                         </div>
//                                                     )}
//                                                 </Draggable>
//                                             ))}
//                                             {provided.placeholder}
//                                         </div>
//                                     )}
//                                 </Droppable>
//                             ))}
//                         </Wrapper>
//                         <Wrapper>
//                             {state.map((el, ind) => (
//                                 <Droppable key={ind} droppableId={`${ind}`}>
//                                     {(provided: { innerRef: React.LegacyRef<HTMLDivElement> | undefined; droppableProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; placeholder: string | number | boolean | {} | React.ReactElement<any, string | React.JSXElementConstructor<any>> | React.ReactNodeArray | React.ReactPortal | null | undefined; }, snapshot: { isDraggingOver: any; }) => (
//                                         <div
//                                             ref={provided.innerRef}
//                                             style={getListStyle(snapshot.isDraggingOver)}
//                                             {...provided.droppableProps}
//                                         >
//                                             {el.map((item, index) => (
//                                                 <Draggable
//                                                     key={item.id}
//                                                     draggableId={item.id}
//                                                     index={index}
//                                                 >
//                                                     {(provided: { innerRef: React.LegacyRef<HTMLDivElement> | undefined; draggableProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; dragHandleProps: JSX.IntrinsicAttributes & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>; }, snapshot: { isDragging: any; }) => (
//                                                         <div
//                                                             ref={provided.innerRef}
//                                                             {...provided.draggableProps}
//                                                             {...provided.dragHandleProps}
//                                                             style={getItemStyle(
//                                                                 snapshot.isDragging,
//                                                                 provided.draggableProps.style
//                                                             )}
//                                                         >
//                                                             <MIcon
//                                                                 icon="apps"
//                                                                 size="var(--epods--icon-size-large)"
//                                                                 color="var(--epods--color-text-primary)"
//                                                                 title={item.content}
//                                                             />
//                                                             <ItemLabel>{item.content}</ItemLabel>
//                                                         </div>
//                                                     )}
//                                                 </Draggable>
//                                             ))}
//                                             {provided.placeholder}
//                                         </div>
//                                     )}
//                                 </Droppable>
//                             ))}
//                         </Wrapper>
//                     </DragDropContext>
//                 </DragDropContainer>
//             </DragDropWrapper>
//             <StyledFooter>
//                 <FooterLinkWrapper>
//                     <Link onClick={() => console.log('link clicked')} >
//                         Help us improve this tool
//                     </Link>
//                 </FooterLinkWrapper>
//             </StyledFooter> */}
//         </Aside>
//     );
// });
