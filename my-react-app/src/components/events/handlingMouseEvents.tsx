import { useState } from 'react';
function MouseTrackerEventExample() {
const [coords, setCoords] = useState({ x: 0, y: 0 });
const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>): void => {
 setCoords({ x: e.clientX, y: e.clientY });
 };
return (
 
 <div>
    <h2>Mouse Event Example</h2>
    <div 
  onMouseMove={handleMouseMove} style={{ height: '200px', background: 'rgba(16, 16, 17, 1)' }}>
 <p>Mouse Position: {coords.x}, {coords.y}</p>
 </div>
 </div>
 );
}
export default MouseTrackerEventExample;