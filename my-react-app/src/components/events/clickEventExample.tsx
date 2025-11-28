function ClickEventExample () {
const handleClick = (): void => {
 alert("Button clicked!" );
 };
return (
 <div>
    <h2>Click Event Example</h2>
 <button onClick={handleClick}>Click me</button>
 </div>
 );
}
export default ClickEventExample ;