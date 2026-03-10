import ProductForm from "./ProductForm";
import ImpactForm from "./ImpactForm";

function Dashboard(){

return(

<div style={{padding:"40px", fontFamily:"Arial"}}>

<h1 style={{textAlign:"center"}}>Rayeva AI Systems</h1>

<div style={{
display:"flex",
justifyContent:"center",
gap:"40px",
marginTop:"40px"
}}>

<div style={{
border:"1px solid #ddd",
padding:"20px",
borderRadius:"10px",
width:"400px"
}}>
<ProductForm/>
</div>

<div style={{
border:"1px solid #ddd",
padding:"20px",
borderRadius:"10px",
width:"400px"
}}>
<ImpactForm/>
</div>

</div>

</div>

);

}

export default Dashboard;