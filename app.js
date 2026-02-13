

//write the code in react : Original react
// how to give id and classname 
//how to give style also : we have to kate style as a object 
const element=React.createElement('h1',{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello coder army");

const element2=React.createElement('h2',{id:"second",className:"Rahul",style:{backgroundColor:"black",fontSize:"30px",color:"white"}},"Maja aaya mujhe");
//how to make nestend element using array
//how to apply css using style attribute with object
const div1=React.createElement("div",{},[element,element2]);

const Reactroot=ReactDOM.createRoot(document.getElementById("root"));
Reactroot.render(div1);



/*
// mai chahta hun dono element render ho
<div>
    <h1>Hello coder army</h1>
    <h2>Maja aya mujhe</h2>
</div>
*/