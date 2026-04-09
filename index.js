import dotenv from 'dotenv'
import app from './src/app.js'
import connetDatabase from './src/config/database.js'

dotenv.config({path:'config.env'})


connetDatabase()
const PORT = process.env.PORT ||5000

app.get ('/',(req,res)=>{
    res.send("node app is Live")
})

app.get ('/api/test/index',(req,res)=>{
    res.json({message:"Api is working now"})
})

app.listen(PORT,()=>{
    console.log(`server is running on on http://localhost:${PORT}`)
})