import { useState } from 'react' ;
function ContactFormEventExample () {
const [email, setEmail ] = useState ('');
const handleSubmit = (e: React.FormEvent <HTMLFormElement >): void => {
 e.preventDefault (); // Prevent reload
 alert(`Submitted: ${email}`);
 setEmail ('');
 };
return (
    <div>
    <h2>Form Submission Event Example</h2>
    <form onSubmit ={handleSubmit }>
    <input
    type="email"
    value={email}
    onChange ={(e) => setEmail (e.target.value)}
    placeholder ="Enter email"
    />
    <button type="submit" >Submit</button>
    </form>
     </div>
  
 
 );
}
export default ContactFormEventExample ;