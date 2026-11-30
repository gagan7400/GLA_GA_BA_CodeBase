import { useState } from 'react';
export default function Form() {
    let [allUsers , setAllUsers] = useState([])
    let submithandler = (e) => {
        e.preventDefault();
        let newuser = {};
        for(let i of event.target){
            if(i.type != "submit"){
                newuser[i.name] = i.value ;
            } }
         setAllUsers([...allUsers ,newuser]);
    }
    console.log(allUsers);
    return (
        <form onSubmit={submithandler}>
            <input type="text" name='username' /> <br />
            <input type="text" name='email' /> <br /> 
            <input type="text" name='password' /> <br />
            <button>Submit</button>
        </form>
    )
}
//state a mutable data of a component
// import { useState } from 'react';
// export default function Form() {
//     let [count, setCount] = useState(0);
//     let inc = () => {
//         setCount(count + 1)
//     }
//     return (
//         <div>
//             <p>Count : {count}</p>
//             <button onClick={inc}>Update </button>
//         </div>
//     )}
// //state a mutable data of a component 