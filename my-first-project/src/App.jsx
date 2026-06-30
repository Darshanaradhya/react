// function UserProfile({name,role,hobby}){
//   function demo(){
//     alert(`Hi, I am ${name} and my hobby is ${hobby}`)
//   }
//   return(
//     <>
//       <h3>{name}</h3>
//       <p className="role-text">{role}</p>
//       <p>{hobby}</p>
//       <button onClick={demo}>Say hello</button>
//     </>
//   )
// }

// function App(){
//   return(
//     <>
//   <UserProfile name="Darshan" 
//     hobby="PLaying cricket"
//     role="Developer" />
//     <UserProfile name="Darshan" 
//     hobby="PLaying cricket"
//     role="Devops" />
//     </>
//   )
// }

// export default App

import {useState} from 'react';

function Counter(){
  const[count,setCounter] = useState(0)
  function handle_Counter(){
    setCounter(count+1)
  }
  return(
    <>
    <p>USe satae</p>
    <p>The count is {count}</p>
    <button onClick={handle_Counter}>click me</button>
    </>
  )
}

export default Counter