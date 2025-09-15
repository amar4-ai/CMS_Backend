const mongoose = require("mongoose")
exports.connectDatabase = async()=>{


    await  mongoose.connect("mongodb+srv://amarkhadkabardiya1234:XDE3OlcenpPKCun3@cluster0.hgmqpgs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    console.log("database connect successfully");
}
// jaba samma darabase coonect hudainah taba sammma wait gara await