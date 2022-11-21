import React from 'react';
import { Card, CardFooter } from '../../Components/Card';
import { Button } from '../../Components/Button';
import { PlaceholderComponent } from '../../Utilities/utils/Storybook/Customs';
import { Container } from '../../Lib/Container';
import { Feedback } from '../../Components/Feedback';

export const CardExample = ({ showGrid, title = "" }: any) => {
    return (
        <Card header={"Card header " + title}>
            <div className="container-fluid position-relative">
                {showGrid && <Grid />}
                <div className="d-flex flex-wrap justify-content-between row  position-relative">
                    <div className="mt-0 mb-0 order-2 order-sm-1 order-md-2 order-xl-1 col-xs-12 col-sm-6 col-md-12 col-xl-8 mb-s no-gutter">
                        <PlaceholderComponent />
                    </div>
                    <div className="order-1 order-sm-2 order-md-1 order-xl-2 col-xs-12 col-sm-6 col-md-12  col-xl-4 p-0 pl-sm-s pl-md-0 pl-xl-s ">
                        <img className="w-100 h-auto" src="https://picsum.photos/130" alt="an abstract background" />
                    </div>
                </div>
            </div>
        </Card>)
}

export const CardBasicExample = ({ title = "", children, ...props }: any) => {
    return (
        <Card header={"Card header " + title} {...props}>
            {children || <PlaceholderComponent className="mt-0 mb-0" />}
        </Card>)
}


export const DisplayIndicator = ({ onChange, children, ...props }: any) => {
    const smartphonexs = 1;
    const smartphoneplusxs = 414;
    const tabletportraitmd = 768;
    const tabletlandscapelg = 960;
    const epolaptopsmallxl = 1280;
    const epolaptopxl2 = 1600;
    const epodesktop2017xxl = 1921;
    const ultrawide4kxxxl = 2600;
    const superultrawide5kxxxl2 = 5120;


    const [w, setW] = React.useState<any>(0);


    const getVP = (clientWidth: any) => {
        let _CVP = "Smartphone XS";
        if (clientWidth >= smartphoneplusxs) {
            _CVP = "Smartphone plus SM";
        }
        if (clientWidth >= tabletportraitmd) {
            _CVP = "Tablet portrait MD";
        }
        if (clientWidth >= tabletlandscapelg) {
            _CVP = "Tablet landscape MD";
        }
        if (clientWidth >= epolaptopsmallxl) {
            _CVP = "Laptop small XL";
        }
        if (clientWidth >= epolaptopxl2) {
            _CVP = "Laptop XL2";
        }
        if (clientWidth >= epodesktop2017xxl) {
            _CVP = "Desktop XXL";
        }
        if (clientWidth >= ultrawide4kxxxl) {
            _CVP = "Ultrawide 4k XXXL";
        }
        if (clientWidth >= superultrawide5kxxxl2) {
            _CVP = "Super ultrawide 5k XXXL2";
        }

        return _CVP;
    }

    return (
        <Container onChange={(_vars: any, width: any) => {
            setW(getVP(width));
            onChange && onChange(width)
        }} {...props}>
            <div className="position-absolute" style={{ bottom: '24px', left: '50%', transform: 'translate(-50%, 0%)', zIndex: 9 }}>
                <Feedback text={w} displayTitleOnTooltip />
            </div>
            {children}
        </Container>
    )
}


export const Grid = ({ gutter = true, color = "bg-canvas" }: any) => {
    const _gutter = gutter ? 'shadow-border' : 'border no-gutter'
    return (
        <div className="row h-100 w-100 bg position-absolute">



            <div className={"col-xs-3 col-xxl-1 d-md-none h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 1</div>
            </div>
            <div className={"col-xs-3 col-xxl-1 d-md-none h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 2</div>
            </div>
            <div className={"col-xs-3 col-xxl-1 d-md-none h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 3</div>
            </div>
            <div className={"col-xs-3 col-xxl-1 d-md-none h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 4</div>
            </div>




            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 01</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 02</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 03</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 04</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 05</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 06</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 07</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 08</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 09</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 10</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 11</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-md-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 12</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 13</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 14</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 15</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 16</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 17</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 18</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 19</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 20</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 21</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 22</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 23</div>
            </div>
            <div className={"col-xs-1 col-xxl-1 d-none d-xxl-block h-100 " + _gutter}>
                <div className={color + " h-100 border-top border-bottom border-light"}>col 24</div>
            </div>
        </div>)
}
