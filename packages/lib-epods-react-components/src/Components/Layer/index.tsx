import * as React from 'react';
import {
    Layer,
    TetherBehavior,
    TETHER_PLACEMENT,
} from 'baseui/layer';
import { useStyletron } from 'baseui';
import { tooltipBaseStyle } from '../Tooltip/styles';

function Wrapper(props: any) {
    const [css] = useStyletron();
    const { offset, color, children, forwardedRef } = props;
    return (
        <div
            className={css({
                position: 'absolute',
                top: `${offset.top}px` || 0,
                left: `${offset.left}px` || 0,
                boxShadow: '0 1px 2px rgba(94, 124, 143, 0.4)',
                '@media print': {
                    visibility: 'hidden',
                },
                maxWidth: '400px',
                ...tooltipBaseStyle({}, props),
                marginLeft: ["left", "right", "auto", "rightBottom", "rightTop", "leftBottom", "leftTop"].includes(props.placement) ? '8px' : '0',
                marginRight: ["left", "right", "auto", "rightBottom", "rightTop", "leftBottom", "leftTop"].includes(props.placement) ? '8px' : '0',
                marginTop: ["bottom", "top", "auto", "bottomRight", "topLeft", "topRight", "bottomLeft"].includes(props.placement) ? '8px' : '0',
                marginBottom: ["bottom", "top", "auto", "bottomRight", "topLeft", "topRight", "bottomLeft"].includes(props.placement) ? '8px' : '0',
                /* ':after': {
                    content: '" "',
                    width: '8px',
                    height: '8px',
                    backgroundColor: 'var(--epods--color-bg-overlays)',
                    position: 'absolute',
                    top: (props.placement == "right" || props.placement == "left")
                        ? 'calc(50% - 4px)'
                        : props.placement == "top"
                            ? 'calc(100% - 4px)'
                            : 'calc(0% - 4px)',
                    left: (props.placement == "top" || props.placement == "bottom")
                        ? 'calc(50% - 4px)'
                        : props.placement == "left"
                            ? 'calc(100% - 4px)'
                            : 'calc(0% - 4px)',
                    transform: 'rotate(45deg)',
                } */
            })}
            ref={forwardedRef}
        >
            {children}
        </div>
    );
}

const initialState = {
    isFirstOpen: false,
    isFirstMounted: false,
    offset1: { top: 0, left: 0 },
};

export class LayerTooltip extends React.Component<
    {
        content?: React.ReactNode
        size?: "default" | "large" | "compact" | "mini",
        placement?: "bottom" | "left" | "right" | "top" | "auto" | "bottomRight" | "rightBottom" | "topLeft" | "topRight" | "rightTop" | "bottomLeft" | "leftBottom" | "leftTop"
    },
    typeof initialState
> {

    anchorRef1: any = React.createRef();
    popperRef1: any = React.createRef();

    state = initialState;

    onPopperUpdate: any = (order: string, normalizedOffsets: any) => {
        this.setState({
            [`offset${order}`]: normalizedOffsets.popper,
        } as any);
    };

    render() {
        return (
            <React.Fragment>
                {this?.props?.children &&
                    React.cloneElement(this?.props?.children as React.ReactElement<any>, {
                        onMouseEnter: () => this.setState({ isFirstOpen: true }),
                        onMouseLeave: () => this.setState({ isFirstOpen: false }),
                        onFocus: () => this.setState({ isFirstOpen: true }),
                        onBlur: () => this.setState({ isFirstOpen: false }),
                        ref: this.anchorRef1
                    })}
                {this.state.isFirstOpen ? (
                    <Layer
                        onMount={() => this.setState({ isFirstMounted: true })}
                        onUnmount={() => this.setState({ isFirstMounted: false })}
                    >
                        <TetherBehavior
                            anchorRef={this.anchorRef1.current}
                            popperRef={this.popperRef1.current}
                            onPopperUpdate={(...args) =>
                                this.onPopperUpdate(1, ...args)
                            }
                            placement={this.props.placement || "auto"}
                        >
                            <Wrapper
                                forwardedRef={this.popperRef1}
                                offset={this.state.offset1}
                                color="rgba(0, 190, 255, 0.86)"
                                placement={this.props.placement || "auto"}
                            >
                                {this.props.content}
                            </Wrapper>
                        </TetherBehavior>
                    </Layer>
                ) : null}
            </React.Fragment>
        );
    }
}