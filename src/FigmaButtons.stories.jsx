import React from 'react';
import {ExploreFill, OutlineTrace, SlidingUnderline} from './FigmaButtons';
const common={label:'Explore MS Series',state:'Interactive',disabled:false};
export default {
 title:'Figma / Interactive buttons',tags:['autodocs'],
 parameters:{layout:'centered',docs:{description:{component:'Local Figma prototype implementation. Hover, leave and click to test. Source: Graphic Design / Web 11. No navigation target is assigned. Geometry rendered using CSS; original temporary SVG masks could not be downloaded.'}}},
 argTypes:{label:{control:'text'},disabled:{control:'boolean'},onClick:{action:'clicked'}}
};
const demo=Story=><div className="figma-demo"><Story/></div>;
export const Fill={name:'01 · Expand fill',args:{...common,state:'Hover'},render:args=><ExploreFill {...args}/>,decorators:[demo],argTypes:{state:{control:'select',options:['Interactive','Default','Hover','Pressed']}},parameters:{docs:{description:{story:'500 ms custom cubic-bezier(.16,1,.3,1); press 120 ms ease-out. Figma Default, Hover, Pressed.'}}}};
export const Outline={name:'02 · Outline trace',args:common,render:args=><OutlineTrace {...args}/>,decorators:[demo],argTypes:{state:{control:'select',options:['Interactive','Default','Draw 1','Draw 2','Draw 3','Hover','Pressed']}},parameters:{docs:{description:{story:'Clockwise trace from top centre: four 112.5 ms linear segments (450 ms total), leave 250 ms ease-out, press 120 ms and 97% scale.'}}}};
export const Underline={name:'03 · Sliding underline',args:common,render:args=><SlidingUnderline {...args}/>,decorators:[demo],argTypes:{state:{control:'select',options:['Interactive','Default','Hover','Leave','Click out','Click reset']}},parameters:{docs:{description:{story:'Enter 280 ms, leave 240 ms, click out 160 ms then re-enter 280 ms. All ease-out.'}}}};
export const Comparison={name:'All three · Live preview',args:{label:common.label,disabled:false},argTypes:{state:{table:{disable:true}}},render:args=><div className="figma-demo"><ExploreFill {...args}/><OutlineTrace {...args}/><SlidingUnderline {...args}/></div>};
