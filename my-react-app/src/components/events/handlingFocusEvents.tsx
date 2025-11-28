import { useState } from 'react';
function FocusInputEventExample () {
const [focused, setFocused ] = useState <boolean>(false);
const handleFocus = (): void => setFocused (true);
const handleBlur = (): void => setFocused (false);
return (
 <div>
    <h2>Focus event Example</h2>
 <input type="text" onFocus={handleFocus } onBlur={handleBlur } />
 {focused && <p style={{ color: 'blue' }}>Start typing your name... </p>}
 </div>
 );
}
export default FocusInputEventExample ;