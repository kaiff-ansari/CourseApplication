import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";


async function register(req, res) {


    try {

        const { email, name, password } = req.body;


        const user = await userModel.findOne({
            email
        })

        if (user) {
            return res.status(409).json({
                message: "user already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
            email,
            name,
            password: hashedPassword,
            role: "user"
        })

        res.status(201).json({
            message: "User registered successfully "
        })
    }

    catch (err) {

        console.log(err);

        res.status(403).json({

            message: "registered does not happen"
        })
    }


}

async function registerAdmin(req, res) {


    try {

        const { email, name, password } = req.body;


        const user = await userModel.findOne({
            email
        })

        if (user) {
            return res.status(409).json({
                message: "user already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await userModel.create({
            email,
            name,
            password: hashedPassword,
            role: "admin"
        })

        res.status(201).json({
            message: "User registered successfully "
        })
    }

    catch (err) {

        console.log(err);

        res.status(403).json({

            message: "registered does not happen"
        })
    }


}


async function login(req, res) {

    try {

        const { email, password } = req.body;

        const user = await userModel.findOne({ email });


        if (!user) {
            return res.status(404).json({
                message: "user does not exists"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "password is wrong "
            })
        }

        const token = jwt.sign(
            { id: user._id, name: user.name, role: user.role },
            process.env.JWT_SECRET
        );

        return res.status(200).json({
            name: user.name,
            email,
            token
        });
    } catch (err) {
        console.log(err);
        res.status(403).json({
            message: "cannot login"
        });
    }
}

export default { register, registerAdmin, login };