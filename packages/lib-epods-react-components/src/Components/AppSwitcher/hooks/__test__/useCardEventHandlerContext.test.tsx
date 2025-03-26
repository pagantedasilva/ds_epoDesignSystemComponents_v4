import { renderHook } from '@testing-library/react';
import { useCardEventHandlerContext } from '../useCardEventHandlerContext'; // Adjust the import path
import { useEventHandlerContext } from '../../../../Lib/EventHandlerManager';

// Mock the event handler context
jest.mock('../../../../Lib/EventHandlerManager', () => ({
  useEventHandlerContext: jest.fn(),
}));

describe('useCardEventHandlerContext', () => {
  const mockEmitEvent = jest.fn();
  const mockEventNames = ['onClick', 'onHover', 'onKeyDown'] as const;

  beforeEach(() => {
    (useEventHandlerContext as jest.Mock).mockReturnValue({
      emitEvent: mockEmitEvent,
      eventNames: mockEventNames,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should return an event handler map for the provided app IDs based on CARD_EVENT_NAMES', () => {
    const appIdList = ['app1', 'app2'];
    const { result } = renderHook(() => useCardEventHandlerContext(appIdList));
    
    appIdList.forEach(appId => {
      expect(result.current.cardEventHandlerMap).toHaveProperty(appId);
      expect(result.current.cardEventHandlerMap[appId]).toHaveProperty('onClick');
      expect(result.current.cardEventHandlerMap[appId]).not.toHaveProperty('onHover');
      expect(result.current.cardEventHandlerMap[appId]).not.toHaveProperty('onKeyDown');
    })
  });

  test('should handle empty context from useEventHandlerContext', () => {
   (useEventHandlerContext as jest.Mock).mockReturnValue({
     emitEvent: () => {},
     eventNames: [],
   });
    const { result } = renderHook(() => useCardEventHandlerContext(['app1']));
    expect(result.current.cardEventHandlerMap['app1']).toEqual({});
    expect(result.current.cardEventHandlerMap['app2']).toEqual(undefined);
  });

  test('should generate correct event handlers', () => {
    const { result } = renderHook(() => useCardEventHandlerContext(['app1']));
    const onClickHandler = result.current.cardEventHandlerMap['app1'].onClick;

    const mockEvent = new MouseEvent('click');
    onClickHandler(mockEvent as any);

    expect(mockEmitEvent).toHaveBeenCalledWith('onClick', 'app1', mockEvent);
  });

  it('should call setCardEventProps with correct parameters', () => {
    const { result } = renderHook(() => useCardEventHandlerContext(['app1']));
    const { cardEventHandlerMap } = result.current;
    expect(cardEventHandlerMap['app1']).toHaveProperty('onClick');

    const eventMock = new MouseEvent('click');
    cardEventHandlerMap['app1'].onClick(eventMock as any);

    expect(mockEmitEvent).toHaveBeenCalledWith('onClick', 'app1', eventMock);
  });

  test('should use filtered events from context', () => {
    const { result } = renderHook(() => useCardEventHandlerContext(['app1']));

    expect(result.current.eventNames).toEqual(mockEventNames);
    expect(Object.keys(result.current.cardEventHandlerMap['app1'])).toEqual(['onClick']);
  });

  test('should work correctly with an empty app ID list', () => {
    const { result } = renderHook(() => useCardEventHandlerContext([]));

    expect(result.current.cardEventHandlerMap).toEqual({});
  });

  test('should correctly update the event handler map when app IDs change', () => {
    const { result, rerender } = renderHook(({ ids }) => useCardEventHandlerContext(ids), {
      initialProps: { ids: ['app1'] },
    });

    expect(result.current.cardEventHandlerMap).toHaveProperty('app1');

    rerender({ ids: ['app2'] });

    expect(result.current.cardEventHandlerMap).not.toHaveProperty('app1');
    expect(result.current.cardEventHandlerMap).toHaveProperty('app2');
  });
});
