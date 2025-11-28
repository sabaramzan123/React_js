import { useState } from 'react';
function NameInputEventExample() {
const [name, setName] = useState<string>('');
const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
 setName(e.target.value);
 };
return (
 <div>
 <h2>Input Event Example</h2>
 <label>Your Name: </label>
 <input type="text" value={name} onChange={handleChange} />
 <p>Hello, {name}</p>
 </div>
 );
}
export default NameInputEventExample;