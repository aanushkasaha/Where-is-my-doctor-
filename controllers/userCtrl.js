const userModel = require('../models/userModels')
const bcrypt = require('bcrypt')
const jwt=require('jsonwebtoken')

// Login callback
const loginController = async(req,res) => {
    try{
        const user=await userModel.findOne({email:req.body.email})
        if(!user){ //checking if email is correct.
            return res.status(200).send({message:"user not found", success: false})
        }
        const isMatch=await bcrypt.compare(req.body.password, user.password)
        if(!isMatch){ //checking if password is correct.
            return res.status(200).send({message:"wrong password", success: false});
        }
        const token=jwt.sign({id: user._id}, process.env.JWT_SECRET,{expiresIn:'1d'})
        res.status(200).send({message:"succesfully logged in", success: true, token:token})
    }catch(error){ 
        console.log(error)
        res.status(500).send({success: false, message:`login controller ${error.message}`});
    }
}

// Register callback
const registerController = async (req,res) => {
    try {
        // Check if user already exists
        const existingUser = await userModel.findOne({ email: req.body.email })
        if (existingUser) {
            return res.status(200).send({ success: false, message: "User already exists" })
        }

        // Hash password
        const password = req.body.password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt) 
        req.body.password = hashedPassword

        // Create new user
        const newUser = new userModel(req.body)
        await newUser.save()

        res.status(201).send({ message: "Registration successful", success: true })
    } catch (error) {
        console.log(error)
        res.status(500).send({ success: false, message: `register controller ${error.message}` });
    }
};

const authController= async(req,res)=>{
    try{
        const user= await userModel.findOne({_id:req.body.userId})
        if(!user){
            return res.status(200).send({message:"user not found", success: false})
        }else{
            res.status(200).send({
                name:user.name,
                email:user.email,
                success:true
            })
        }
    }catch(error){
        concole.log(error)
        res.status(500).send({message:"auth error", success: false, error: error})
    }
};

module.exports = { loginController, registerController, authController}
