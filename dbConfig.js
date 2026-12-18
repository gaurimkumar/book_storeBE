const mongoose = require('mongoose')

mongoose.connect(process.env.connectionString).then((res)=>{
    console.log('Connected to mongoose')
}).catch((err)=>{
    console.log(err)
})