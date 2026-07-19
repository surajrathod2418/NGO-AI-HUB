import {useState} from "react";


function RegisterNGO(){


const [ngo,setNgo]=useState({

ngo_name:"",
description:"",
city:"",
state:"",
phone:"",
website:""

});


function handleChange(e){

setNgo({

...ngo,

[e.target.name]:e.target.value

});

}



async function submit(){


const response = await fetch(

"http://127.0.0.1:8000/ngo/create",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(ngo)

}

);



const data = await response.json();


console.log(data);


alert(
"NGO Registered Successfully ID : "
+ data.id
);


}



return (

<div>


<h1>
Register NGO
</h1>


<input
name="ngo_name"
placeholder="NGO Name"
onChange={handleChange}
/>


<br/>


<input
name="description"
placeholder="Description"
onChange={handleChange}
/>


<br/>


<input
name="city"
placeholder="City"
onChange={handleChange}
/>


<br/>


<input
name="state"
placeholder="State"
onChange={handleChange}
/>


<br/>


<input
name="phone"
placeholder="Phone"
onChange={handleChange}
/>


<br/>


<input
name="website"
placeholder="Website"
onChange={handleChange}
/>


<br/>


<button onClick={submit}>
Submit
</button>



</div>

)

}


export default RegisterNGO;