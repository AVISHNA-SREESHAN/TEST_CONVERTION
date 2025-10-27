import React, { useState } from 'react'
import {Form , Button} from 'react-bootstrap'
const Newtext = () => {
    const [upper, setupper] = useState("")
    const [first, setfirst] = useState("")
   
 
    const change=(e)=>{
    setfirst(e.target.value)
    }
    console.log(first);

    const click=()=>{
        setupper(first.toUpperCase());
    }
console.log(upper);

    const click1=()=>{
        setupper(first.toLowerCase());
    }
    const click3=()=>{
        setupper("");
    }

    // capitalize
    
    const click2=()=>{
        const words = first.split(' ');
        const capitalizedWords = words.map(word => {
          return word.charAt(0).toUpperCase() + word.slice(1);
        });
        setupper(capitalizedWords.join(' '));
    }

    // copy to clipboard
    
const click4=()=>{
  navigator.clipboard.writeText(first)
  .then(() => {
    alert('Text copied to clipboard!');
  })
  .catch((error) => {
    console.error('Failed to copy:', error);
  });

}

  return (
    <div> 
        <Form>

      <Form.Group controlId="exampleForm.ControlTextarea1" style={{margin:"200px 200px 20px 200px", textAlign:"center", borderRadius:"25%"}}>
        <Form.Label style={{fontSize:"30px", fontFamily:"cursive"}}> <span style={{color:"red"}}>Convert</span> <span style={{color:"blue"}}>Your</span> <span style={{color:"green"}}>Text</span> </Form.Label>
        <Form.Control as="textarea" rows={3} onChange={change} 
        name="text"/>{upper}
      </Form.Group>
    </Form>
    <div style={{textAlign:"center"}}>
    <Button  variant="outline-primary" onClick={click}> Convert To Capital</Button>{' '}
      <Button variant="outline-secondary" onClick={click1}> Convert To Small</Button>{' '}
     
      <Button variant="outline-success" onClick={click2}>Capitalize</Button>{' '}
      <Button variant="outline-warning" onClick={click3}>Remove Text</Button>{' '}
      <Button variant="outline-danger"
       onClick={click4}
       >Copy To ClickBoard</Button>{' '}
      </div >
    
    </div>
  )
}

export default Newtext