const mongoose=require('mongoose');
require("dotenv").config();
const dbConnect=()=>{mongoose.connect(process.env. MONGODB_URI)


.then(()=>console.log("successful"))
.catch((error)=>{
    console.log("issue");
    console.error(error.message);
    process.exit(1);
});
}
module.exports=dbConnect;