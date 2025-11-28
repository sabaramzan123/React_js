function KeyPressInputEventExample () {
 const handleKeyDown = (e: React.KeyboardEvent <HTMLInputElement >):
void => {
 if (e.key === 'Enter') {
 alert('Enter pressed!' );
 }
 };
 return (
    <div>
        <h2>Keyboard press Event Example</h2>
        <input type="text" onKeyDown={handleKeyDown }
        placeholder ="Type and press Enter" />
    </div>
    
 ) 
 }
export default KeyPressInputEventExample ;