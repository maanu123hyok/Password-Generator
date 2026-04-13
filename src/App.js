import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NUM, UC, SYMB } from './data/passChar';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer,toast } from 'react-toastify';
function App() {
  let[uppercase,setUppercase]=useState(false);
  let[lowercase,setLowercase]=useState(false);
  let[number,setNumber]=useState(false);
  let[symbol,setSymbol]=useState(false);
  let[passlen,setPasslen]=useState(0);
  let[fpass,setfPass]=useState("Choose password length");
  let createPassword=()=>{
    let charSet="";
    let finalPass='';
    if(uppercase || lowercase ||number||symbol){
      if(uppercase){charSet+=UC};
      if(lowercase){charSet+=LC};
      if(number){charSet+=NUM};
      if(symbol){charSet+=SYMB};
      console.log(charSet);
      if(passlen==""){
        toast.error("Set password length");
      }
    }else{
      toast.warning("Choose password condition");
    }

    for(let i=0;i<passlen;i++){
      finalPass+=charSet.charAt(Math.floor(Math.random()*charSet.length));
    }
    setfPass(finalPass);
  }

  let copyFunc=()=>{
    navigator.clipboard.writeText(fpass);
  }
  return (
    
    // passwordBox
   <div className='passwordBox'>
    <ToastContainer/>
    <h2>Password Generator</h2>

    {/* passwordBoxinput */}
    <div className='passwordBoxinput'>
      <input type='text' readOnly value={fpass}></input>
      <button onClick={copyFunc}>Copy</button>
    </div>

    {/* passwordBoxlength and conditions */}
    <div className='passwordBoxlength'>
      <label>Password Length</label>
      <input type="number" max={20} min={5} val={passlen} onChange={(e)=>{setPasslen(e.target.value)}}></input> 
    </div>

    <div className='passwordBoxlength'>
      <label>Include Uppercase Letters</label>
      <input type="checkbox" onChange={()=>{setUppercase(!uppercase)}} checked={uppercase}></input>
    </div>

    <div className='passwordBoxlength'>
      <label>Include Lowercase Letters</label>
      <input type="checkbox" checked={lowercase} onChange={()=>{setLowercase(!lowercase)}}  ></input>
    </div>

    <div className='passwordBoxlength'>
      <label>Include Numbers</label>
      <input type="checkbox" checked={number} onChange={()=>{setNumber(!number)}} ></input>
    </div>

    <div className='passwordBoxlength'>
      <label>Include Symbols</label>
      <input type="checkbox" checked={symbol} onChange={()=>{setSymbol(!symbol)}} ></input>
    </div>

    {/* generate password button */}
    <button className='generatePassword' onClick={()=>{createPassword()}}>Generate Password</button>
   </div>
  );
}

export default App;
