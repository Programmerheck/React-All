import { useState, useTransition } from 'react'
// import Checkboxes  from './Skills'
import './App.css'
// import College from './College'
// import { useFormStatus } from 'react-dom'
import  {useActionState} from 'react'
// import Clock from './Clock'
// import Skills from './Skills'
// import User from './user'

function App() {
  // const [val, setVal] = useState("umair")
   
  // const [name,setName]=useState('')
  // const [password,setPassword]=useState('')
  // const [email,setEmail]=useState('')

  // const [gender,setGender]=useState('female')
  // const [city,setCity]=useState('mardan')

  // const userData=[
  //   {
  //     name:'khan',
  //     age:'30',
  //     email:'khan@gmail.com',
  //     id:1
  //   },
  //   {
  //     name:'doni',
  //     age:'20',
  //     email:'doni@gmail.com',
  //     id:2
  //   }
  // ]


  // const userData=[
  //   {
  //     name:'khan',
  //     age:'30',
  //     email:'khan@gmail.com',
  //     id:1
  //   },
  //   {
  //     name:'doni',
  //     age:'20',
  //     email:'doni@gmail.com',
  //     id:2
  //   }
  // ]

  // const[color,setColor]=useState('red')

  // const collegeDate=[
  //   {
  //     name:'iet collage',
  //     city:'jalala',
  //     website:'www.iet.collage',
  //     student:{
  //         name:'khan',
  //         age:'20',
  //     }
  //   },
  //    {
  //     name:'Mardan collage',
  //     city:'mardan',
  //     website:'www.mardan.collage',
  //     student:{
  //         name:'debraa',
  //         age:'20',
  //     }
  //   }   
  // ]

  // const handleSubmit=async()=>{
  //   await new Promise(res=>setTimeout(res,2000));
  //   console.log('submit');
  // }

  //  function CustomForm() {
  //   const  {pending}=useFormStatus();
  //   console.log (pending);
  //   return(
  //     <div>
  //          <input type="text" placeholder='enter name'/><br /><br />

  //               <input type="text" placeholder='pasword'/><br /><br />

  //               <button disabled={pending}>{pending ? 'Submitting...' : 'submit'}</button>
  //     </div>
  //   )
  // }

  // use transition
  // const [pending,setPending]=useState('false');

  // const handleButton=async ()=>{
  //   setPending(true)
  //  await new Promise(res=>setTimeout(res,2000))
  // }         dosra trareeeqa

  //  const [pending,startTransition]=useTransition();
  
  //  const handleButton=async ()=>{
  //  startTransition=async ()=>{
  
  //  await new Promise(res=>setTimeout(res,2000))
  // } 
// }

// const [users,setUsers]=useState([])
// const [user,setUser]=useState();
// const handleAddUser=()=>{
//    setUsers([...users,user])
 
// }

//  const total=users.length

//   const last=users[users.length-1]
//  const unique=[...App.new (users)].length

// const handleSubmit=async (previousData,formData)=>{
//   let name=formData.get('name')
//   let password=formData.get('password')

//   console.log('handleSubmit called',name,password),
//   await new Promise(res=>setTimeout(res,2000))

//   if(name && password){
//     return {message:'Data submitted',name,password}
//   }else{
//     return {error:'Faild to submit',name,password}
//   }
// }
 
// const [data,action,pending]=useActionState(handleSubmit,undefined)
 

      //  simple validaition
    // const [name,setName]=useState('')
    // const [nameErr,setNameErr]=useState('')

    // const [password,setPassword]=useState('')
    // const [passErr,setPassErr]=useState('')

    // const handleName=(event)=>{
    //        console.log(event.target.value);
    //        if(event.target.value.length>5){
    //         setNameErr('please enter valid username only 5 character allowed')
    //        }else{
    //         setNameErr()
    //        }

    // }

    //  const handlePassword=(event)=>{
    //          let regix=/^[A-z0-9]+$/i;  
    //        if(regix.test(event.target.value)){
    //         setPassErr()
           
    //        }else{
    //         setPassErr('please enter valid password only number and alphabets allowed')
    //        }

    // }    end
        
      //   const handleLogin=(preData,formData)=>{
      //       let name=formData.get('name')
      //       let password=formData.get('password')
      //       let regex = /^[A-Z0-9]+$/i

      //       if(!name || name.lenght>5){
      //         return{error:'Name connot of empty and should not contain more ethan 5 character',name,password}
      //       }else if(!regex.test(password)){
      //              return{error:'password cantain only number and alpbate',name,password}
      //       }else{
      //          return{message:'login done',name,password}
      //       }
      //   }

      //  const[data,action,pending]=useActionState(handleLogin)end
    
      // const colors=JSON.parse(localStorage.getItem('color'))
      //  const[e,setR]=useState(colors && colors.r?colors.r:0);
      //  const[g,setG]=useState(colors && colors.g?colors.r:0);
      //  const[b,setB]=useState(colors && colors.b?colors.r:0);
          
      // const save=()=>{
      //   console.log('saved')

      //   localStorage.setItem('color',JSON.stringify({r,g,b}))
      // } end
 
  return (
    <>
      {/* <h1>color mixer</h1>
      <data value="" style={{backgroundColor:'rgb('+r+','+g+','+b+')',height:200,width:200}}>

      </data>
      <label htmlFor="">Red</label>
      <input type="range" 
      value={r}
      onChange={(event)=>setR(event.target.value)}
      
      min={0} max={255}/>
      <br />
      <br />
         <label htmlFor="">Green</label>
          <input type="range" 
                value={g}
           onChange={(event)=>setG(event.target.value)}
          min={0} max={255}/>
          <br />
          <br />
           <label htmlFor="">Blue</label>
          <input type="range" 
                value={b}
           onChange={(event)=>setB(event.target.value)}
          min={0} max={255}/>
          <br />
          <br />
          <button onClick={save}>Save color</button>
          <br /><br /> */}

    {/* <h1>validation with useActionState in react</h1>
    {
      data?.message && <span style={{color:green}}>{data?.message}</span>
    }
    {
      data?.error && <span style={{color:red}}>{data?.error}</span>
    }
    <form action={action}>
      <input defaultValue={data?.name} type="text" name='name' placeholder='enter name' />
      <br /><br />
      <input defaultValue={data?.password} type="text" name='password' placeholder='enter password' />
      <br /><br />
      <button disabled={data?.error}>log in</button>
    // </form> */}  end

     {/* simple validation */}
    {/* <input type="text" className={nameErr?'error':''} onChange={handleName} placeholder='enter your name' />
    <span className='red-color'>{nameErr && nameErr}</span>
    <br /><br />
    <input type="text" className={passErr?'error':''} onChange={handlePassword} placeholder='enter password' />
    <span className='red-color'>{passErr && passErr}</span>
       <br /><br />
    // <button disabled={nameErr || passErr}>log in</button> */} end

     {/* <h1>Get input value</h1>
     <input type="text" value={val} onChange={(event)=>setVal(event.target.value)} placeholder='enter user name'/>
      <h1>{val}</h1>
      <button onClick={()=>setVal("")}>clear</button> */}
     
      {/* <h1>Controller component</h1>
      <form action="" method='get'>
          <input type="text" value={name}
          onChange={(event)=>setName(event.target.value)} placeholder='enter Name' />
          <br /><br />
          <input type="text" value={password} onChange={(event)=>setPassword(event.target.value)} placeholder='enter Password' />
          <br /><br />
          <input type="text" value={email}  onChange={(event)=>setEmail(event.target.value)} placeholder='enter email' />
          <br /><br />
          <button>Submit</button>
          <button onClick={()=>{setEmail("");setName('');setPassword('')}}>Clear</button>
          <h1>{name}</h1>
           <h1>{password}</h1>
            <h1>{email}</h1>
      </form> */}
{/*        
       <h1>Handle your check box</h1>

       <Skills/> */}

      {/* <h1>Handle radio and drop dowen</h1>
      <h4>Select Gender</h4>
      <input type="radio" onChange={(event)=>setGender(event.target.value)} checked={gender=='male'} value={'male'} name='gender' id='male' />
      <label htmlFor="male">Male</label>
      <input type="radio" onChange={(event)=>setGender(event.target.value)} checked={gender=='female'} value={'female'} name='gender' id='female' />
      <label htmlFor="female">Female</label>
      <h2>select gender:{gender}</h2>
      <br />
      <br />
      <br />
      <h3>select city</h3>
        <select onChange={(event)=>setCity(event.target.value)} defaultValue={'mardan'} >
          <option value="mardan">mardan</option>
          <option value="jalala">jalala</option>
          <option value="shergarh">shergarh</option>
        </select>
        <h2>select city:{city}</h2> */}

        {/* <h1>Loop in jsx with Map Funtion</h1>
           <table border='1'>
            <thead>
              <tr>
                <td>id</td>
                <td>name</td>
                <td>age</td>
                <td>email</td>
              </tr>
            </thead>
            <tbody>
              {
                userData.map((user)=>
                <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
              </tr>
                )
              }
            </tbody>
           </table>
           

          // with out loop
          <h1>dummy data</h1>
           <table border='1'>
            
            <thead>
              <tr>
                <td>id</td>
                <td>name</td>
                <td>age</td>
                <td>email</td>
                </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>khan</td>
                <td>20</td>
                <td>khan@gmail.com</td>
                </tr>
            </tbody>
           </table> */}

           {/* <h1>Reuse component in loop</h1>
           {
            userData.map((user)=>(
              <div key={user.id}>
                <User user={user}/>
                </div>
            ))
           } */}

           {/* <h1>Digital Clock in react js </h1>
           
           <select onChange={(event)=>setColor(event.target.value)}>
            <option value={"white"}> white </option>
            <option value={"red"}>Red</option>
            <option value={"orange"}>orange</option>
           </select>

           <Clock color={color}/> */}

           {/* <h1>Nested looping with component</h1>
           {
            collegeDate.map((college,index)=>(
              <div key={index}>
              <College college={college}/>
              </div>
            ))
           } */}

            {/* <h1>Hooks in React js</h1> */}
{/* 
            useFormStatus Hook in react

            <div>
              <h1>useFormstatus hook in react js 19</h1>
              <form action={handleSubmit}>
                <CustomForm/>
              </form>
            </div>
            */}

           {/* <h1>useTranstion Hook in react js 19</h1> */}
           {/* <button disabled={pending} onClick={handleButton}>click</button> */}
                 
                 {/* 2nd method */}
                 {/* <button disabled={pending} onClick={handleButton}>click</button> */}

           
           {/* <h3>total user:{total}</h3>
           <h3>last user:{last}</h3>
           <h3>unique user:{unique}</h3>
           
           <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder='add new user'/>
            <button onClick={handleAddUser}>Add user</button>

            {
              users.map((item,index)=>(
                <h4 key={index}>{item}</h4>
              ))
            } */}
{/* 
            <h1>useActionstate hook</h1>
            <form action={action}>
              <input defaultValue={data?.name} type="text" placeholder='enter name' name='name'/>
              <br /><br />
              <input defaultValue={data?.password} type="password"  placeholder='enter password' name='password'/>
              <br /><br />
              <button disabled={pending}>Submit</button><br />
                 */}
               
            {/* </form>
             {
                  data?.error && <span style={{color:'red'}}>{data?.error}</span>
                }
                  {
                  data?.message && <span style={{color:'green'}}>{data?.message}</span>
                }

                <h3>Name:{data?.name}</h3>
                <h3>Passowrd:{data?.password}</h3> */}
    </>
  )
}

export default App
