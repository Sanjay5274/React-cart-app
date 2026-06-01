import { useState } from 'react';


function Course(props){
  const [purchase, setPurchase] = useState(false);
  function BuyCourse(discount){
    console.log(props.name,"Purchased with",discount,"%");
    setPurchase(true);
  }
  return(
      <div className= "card">
      <img src={props.image} alt=""/>
      <h3>{props.name}</h3>
      <p>{props.price}</p>
      <button onClick={()=>BuyCourse(20)}>Buy Now</button>
      <button onClick={()=>props.delete(props.id)}>Delete</button>
      <p>{purchase ? "Purchased!" : "Get it Broo!"}</p>
    </div>
  );

}
export default Course
