

const a = new Array(5);
a.fill(0); //0 in all indices
a.fill(1,2); //1 in indices starting at 2
a.fill(5,1,3); //5 in indices 1 to 3


const caseString = 'StRiNg';
const upperString = caseString.toUpperCase();
const lowerString = caseString.toLowerCase();


const stringExample = 'abc123';
const charCodeExample = stringExample.charCodeAt(2);


let points = [{x:0,y:4},{x:3,y:1},{x:5,y:2}];
points.sort((a, b) => a.y - b.y);
