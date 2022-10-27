import React from 'react';
import { Card, CardFooter } from '../../Components/Card';
import { Button } from '../../Components/Button';
import { PlaceholderComponent } from '../../Utilities/utils/Storybook/Customs';

export const CardExample = ({ title = "" }: any) => {
    return (
        <Card header={"Card header " + title}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <PlaceholderComponent className="mt-0 mb-0" />
                <div style={{ width: '250px' }}>
                    <img className="ml-s" src="https://picsum.photos/130" alt="an abstract background" />
                </div>
            </div>
        </Card>)
}



export const Grid = ({ color = "bg-canvas" }: any) => {
    return (
        <div className="row h-100 w-100 bg position-absolute">
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 01</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 02</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 03</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 04</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 05</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 06</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 07</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 08</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 09</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 10</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 11</div>
            </div>
            <div className="col-xs-1 col-xxl-1 h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 12</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 13</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 14</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 15</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 16</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 17</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 18</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 19</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 20</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 21</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 22</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 23</div>
            </div>
            <div className="col-xs-1 col-xxl-1 d-none d-xxl-block h-100 shadow-border">
                <div className={color + " h-100 border-top border-bottom border-light"}>col 24</div>
            </div>
        </div>)
}
