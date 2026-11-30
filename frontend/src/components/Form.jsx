import { useState } from 'react';
export default function Form() {
    let [username, setUsername] = useState("")
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let [users, setUsers] = useState([]);
    let [show, setShow] = useState(true)
    let submithandler = (e) => {
        e.preventDefault();
        setUsers([...users, { username, email, password }]);
    }
    return (
    <div className='form'>
            <form onSubmit={submithandler}>
            <input type="text" value={username} onChange={(e) => {
                setUsername(e.target.value);
            }} /> <br />
            <input type="text" value={email} onChange={(e) => {
                setEmail(e.target.value);
            }} /> <br />
            <input type={show ? "text" : "password"} value={password} onChange={(e) => {
                setPassword(e.target.value);
            }} />
            <button onClick={() => { setShow(!show) }}>
                {show ? "hide":"show"}
            </button>
            <br />
            <button>Submit</button>
        </form>
    </div>
    )
}
// import { useState } from 'react';
// export default function Form() {
//     let [allUsers, setAllUsers] = useState([])
//     let submithandler = (e) => {
//         e.preventDefault();
//         let newuser = {};
//         for (let i of event.target) {
//             if (i.type != "submit") {
//                 newuser[i.name] = i.value;
//             }
//         }
//         setAllUsers([...allUsers, newuser]);
//     }
//     console.log(allUsers);
//     return (
//         <form onSubmit={submithandler}>
//             <input type="text" name='username' /> <br />
//             <input type="text" name='email' /> <br />
//             <input type="text" name='password' /> <br />
//             <button>Submit</button>
//         </form>
//     )
// }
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