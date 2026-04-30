// import { useState } from "react"

// function Skills(){
//     const [skills,setSkills]=useState([])
//      const handleSkills=(event)=>{
//         console.log(event.target.value, event.target.checked);
//         if(event.target.checked){
//             setSkills([...skills,event.target.value])

//         }else{
//             setSkills([...skills.filter((item )=> item != event.target.value)])
//         }
//      }
//     return(
//         <div>
//             <h2>select your skill</h2>
//              <input onChange={handleSkills} type="checkbox" id="php" value="php" />
//              <label htmlFor="php" >PHP</label>
//                  <br />
//                  <br />
//               <input onChange={handleSkills} type="checkbox" id="js" value="js" />
//              <label htmlFor="js">js</label>
//              <br />
//              <br />

//               <input onChange={handleSkills} type="checkbox" id="css" value="css" />
//              <label htmlFor="css">CSS</label>
//              <br />
//              <br />

//               <input onChange={handleSkills} type="checkbox" id="java" value="java" />
//              <label htmlFor="java">java</label>
             
//              <h3>{skills}</h3>

//         </div>
//     )
// }

// export default Skills