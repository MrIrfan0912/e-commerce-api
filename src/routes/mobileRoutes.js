import express from 'express'
const mobileRouter = express.Router()
mobileRouter.get('/mbe',(req,res)=>{
    res.send("Hey , i am mobile router")
})
export default mobileRouter