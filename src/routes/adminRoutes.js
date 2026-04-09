import express from 'express'
const adminRouter = express.Router()
adminRouter.get('/adm',(req,res)=> {
    res.send("Hey , i am admin router")
})
export default adminRouter 