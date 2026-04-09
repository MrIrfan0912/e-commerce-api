import mongoose from "mongoose";


 const userSchema = new mongoose.Schema({
 name :{type:String,trim:true,default:"",uppercase:true},

 email:{type:String,trim:true,lowercase:true},

 phome:{type:String,trim:true,default:""},

 password:{type:String,trim:true,default:""},

 avatar:{type:String,default:""},

 isVarified:{type:Boolean,default:false},

  isBlocked:{type:Boolean,default:false},

  otp:{type:String,default:""},

  otpExpire:{type:Date},

  resetPasswordToken:{type:String},

   resetPasswordExpire:{type:Date}



 },{timestamps:true})



 const UserModel = mongoose.model("user", userSchema)
  export default UserModel