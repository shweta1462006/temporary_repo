
const Movies_Users = require("../model/user.model.js");
const bcrypt = require("bcrypt");
const mongoose  = require("mongoose")
const jwt = require("jsonwebtoken");
 

const SECRET_KEY = process.env.JWT_SECRET || "hellomernstack";

// REGISTER
const register = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const userExists = await Movies_Users.findOne({ username });

        if (userExists) {
            return res.status(409).json({
                message: "User Already Exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await Movies_Users.create({
            username,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "User Registered Successfully",
            user: {
                id: newUser._id,
                username: newUser.username
            }
        });

    } catch (error) {
        console.log("Register Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};


// LOGIN
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const userExists = await Movies_Users.findOne({ username });

        if (!userExists) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        const isMatched = await bcrypt.compare(
            password,
            userExists.password
        );

        if (!isMatched) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id: userExists._id.toString(),
                username: userExists.username
            },
            SECRET_KEY,
            { expiresIn: "30m" }
        );

        return res.status(200).json({
            message: "Login Successful",
            token,
            user: {
                id: userExists._id,
                username: userExists.username
            }
        });

    } catch (error) {
        console.log("Login Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};
const loginPage =(req,res)=>{
  res.send("loginPage")
}
const RegisterPage =(req,res)=>{
  res.send("registerPage")
}

module.exports = {
    register,
    login,loginPage,RegisterPage
};
