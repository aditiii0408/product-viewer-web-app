import { useState, useRef } from 'react';
import './App.css';
import ModelViewer from './ModelViewer';
import emailjs from "@emailjs/browser";

function App() {
  const [count, setCount] = useState(0);
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [msg,setMsg] = useState("");


  const rName = useRef();
  const rEmail = useRef();
  
   const hName = (event) => {setName(event.target.value);}
   const hEmail = (event) => {setEmail(event.target.value);}

  const save = (event) => {
 
  event.preventDefault();

   if(name === "")
{
  toast.error("please enter a name",{autoClose:1000});
  rName.current.focus();
  return;
}

  if(name.trim() === "")
{
  toast.error("Name cannot be blank spaces",{autoClose:1000});
  setName("");
  rName.current.focus();
  return;
}

if(!name.match(/^[A-Za-z ]+$/))
{
  toast.error("Name can only be alphabets",{autoClose:1000});
  setName("");
  rName.current.focus();
  return;
}

  if(email === "")
{
  toast.error("please enter email",{autoClose:1000});
  rEmail.current.focus();
  return;
}

let data = {name,email};
emailjs.send("service_123456","template_v37qk2a",data,"V96JEgW5SwcWI8k78")
.then(res => {
  alert("Subscribed");
  setName("");
  setEmail("");
  rName.current.focus();
})
.catch( err => {
 console.log("issue"+err);
});


}

  return (
    <div className="app-container">
      <div className="info">
        <h1>🎧 Noise-Cancelling Headphones</h1>
        <p>Experience immersive sound with our premium over-ear headphones.</p>
        <ul>
          <li>✔️ Active Noise Cancellation</li>
          <li>✔️ 40-Hour Battery Life</li>
          <li>✔️ Bluetooth 5.2 Support</li>
        </ul>
      </div>

      <div className="viewer">
        <ModelViewer />
      </div>

      <form className="form" onSubmit={save}>
        <h2> Get Updates If Interested </h2>
        <input type="text" placeholder="Your Name" onChange={hName} ref={rName} value={name} /> <br/><br/>
        <input type="email" placeholder="Email Address" onChange={hEmail} ref={rEmail} value={email} /><br/><br/>
        <button type="submit">Subscribe</button>
      </form> 
<br/><br/>
    </div>
  );
}

export default App;
