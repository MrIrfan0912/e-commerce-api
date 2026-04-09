
import UserModel from "../../models/userModel.js"
import bcrypt from "bcryptjs"

export const registerUser = async (req,res) => {
    try {
        const { name, email, phone, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "plz Provide email and password"
            })
        }
        let user = await UserModel.findOne({ email });
        if (user) {
            return res.status(400).json({
                success: false,
                message: "user with this eamil already exists"
            })
        }
        let hashPassword = await bcrypt.hash(password, 10)

        user = await UserModel.create({
            name,
            email,
            phone,
            password: hashPassword
        })


        res.status(200).json({
            success: true,
            message: "user Registerd Succefully", 
            user
        })




    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Server Error",
            error
        })
    }
}


export const loginUser = async (req,res) => {
    try {
        const {email,password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "plz Provide email and password"
            })
        }
        let user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Eamil or password is wrong"
            })
        }
         
        let userhashPassword= user.password
        
        const isMatched= await bcrypt.compare(password,userhashPassword)

       if (!isMatched) {
            return res.status(400).json({
                success: false,
                message: "Eamil or password is wrong"
            })
        }


        res.status(200).json({
            success: true,
            message: "user loggedin Succefully", 
            user
        })




    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Server Error",
            error
        })
    }
}