import { useEffect, useState } from "react";

function LifecycleExample(){
    const [count, setCount] = useState(0);

    //component Did Mount : update
    useEffect(() => {
        if(count > 10){
            console.log("Component mounted")
        }
        
    }, [count]); //runs when count changes -> dependency array

   

    return(
        <div>
            <h2>Lifecycle Demo</h2>
            <p>You clicked {count} times</p>
            <button onClick={()=> setCount(count+1)}>Click me</button>
        </div>
    )
}

export default LifecycleExample