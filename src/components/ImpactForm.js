import axios from "axios";
import { useState } from "react";

function ImpactForm() {

const [amount, setAmount] = useState("");
const [result, setResult] = useState(null);

const submit = async () => {

try {

const res = await axios.post(
"http://localhost:5000/api/report/generate",
{ amount }
);

setResult(res.data.report);

} catch (error) {

console.error("Error generating report:", error);

}

};

return (

<div style={{padding:"30px", fontFamily:"Arial"}}>

<h2>Impact Report Generator</h2>

<input
type="number"
placeholder="Order Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
style={{
padding:"8px",
width:"200px",
marginRight:"10px"
}}
/>

<button
onClick={submit}
style={{
padding:"8px 15px",
background:"#007bff",
color:"white",
border:"none",
cursor:"pointer"
}}
>
Generate Report
</button>


{result && (

<div style={{
marginTop:"20px",
padding:"15px",
border:"1px solid #ccc",
borderRadius:"5px",
width:"350px"
}}>

<h3>Impact Report</h3>

<p><b>Carbon Saved:</b> {result.carbon_saved}</p>
<p><b>Trees Equivalent:</b> {result.trees_planted_equivalent}</p>
<p><b>Plastic Reduction:</b> {result.plastic_reduction}</p>
<p><b>Sustainability Score:</b> {result.sustainability_score}</p>

</div>

)}

</div>

);

}

export default ImpactForm;