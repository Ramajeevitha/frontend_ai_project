import axios from "axios";
import { useState } from "react";

function ProductForm(){

const [name,setName] = useState("");
const [description,setDescription] = useState("");
const [result,setResult] = useState(null);

const submit = async () => {

try{

const res = await axios.post(
"http://localhost:5000/api/category/generate",
{ name, description }
);

setResult(res.data.aiResponse);

}catch(err){

console.error(err);

}

};

return(

<div style={{padding:"40px",fontFamily:"Arial"}}>

<h2>AI Category Generator</h2>

<input
placeholder="Product Name"
onChange={(e)=>setName(e.target.value)}
style={{width:"300px",padding:"8px",marginBottom:"10px"}}
/>

<br/>

<textarea
placeholder="Description"
onChange={(e)=>setDescription(e.target.value)}
style={{width:"300px",height:"80px",padding:"8px"}}
/>

<br/>

<button
onClick={submit}
style={{
marginTop:"10px",
padding:"10px 20px",
background:"#4CAF50",
color:"white",
border:"none",
cursor:"pointer"
}}
>
Generate
</button>



{result && (

<div style={{marginTop:"30px"}}>

<h3>AI Result</h3>

<div style={{
border:"1px solid #ddd",
padding:"20px",
borderRadius:"8px",
width:"400px",
background:"#f9f9f9"
}}>

<p><b>Primary Category:</b> {result.primary_category}</p>

<p><b>Sub Category:</b> {result.sub_category}</p>

<p><b>SEO Tags:</b></p>
<ul>
{result.seo_tags.map((tag,index)=>(
<li key={index}>{tag}</li>
))}
</ul>

<p><b>Sustainability Filters:</b></p>
<ul>
{result.sustainability_filters.map((item,index)=>(
<li key={index}>{item}</li>
))}
</ul>

</div>

</div>

)}

</div>

);

}

export default ProductForm;