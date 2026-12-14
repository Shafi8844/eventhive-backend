import type { Request, Response } from "express"
import { userServices } from "./user.service"

const createUser=async(req:Request,res:Response)=>{
    try{
        const result = await userServices.createUserIntoDB(req.body);
        res.status(201).json({
            success:true,
            message:"User has been created successfully",
            data:result.rows[0]
        });
    }catch(error:any){
        res.status(500).json({
            success:false,
            message:error.message || "internal server error",
            error:error
        });
    };
};

const getAllUser=async(req:Request,res:Response)=>{
    try{
        const result = await userServices.getAllUser();
        res.status(200).json({
            success:true,
            message:"Users fetched successfully",
            data:result.rows
        });
    }catch(error:any){
        res.status(500).json({
            success:false,
            message:error.message || "Internal Server error",
            error:error
        });
    };
};

const getOneUser = async(req:Request,res:Response)=>{
    try{
        const {id}=req.params;
        const result = await userServices.getOneUser(Number(id));
        res.status(200).json({
            success:true,
            message:"user fetched successfully",
            data:result.rows
        });
    }catch(error:any){
        res.status(500).json({
            success:false,
            message:error.message || "Internal Server error",
            error:error
        });
    };
};

const updateUser = async(req:Request,res:Response)=>{
    try{
        const {id} =req.params;
    const result = await userServices.updateUser(Number(id),req.body);
    res.status(200).json({
        success:true,
        message:"User updated successfullly",
        data:result.rows[0]
    });
    }catch(error:any){
        res.status(500).json({
            success:false,
            message:error.message || "Internal Server Error",
            error:error
        });
    };
};
const deleteUser = async(req:Request,res:Response)=>{
    try{
        const {id}=req.params
        const result = await userServices.deleteUser(Number(id));
        res.status(200).json({
            success:true,
            message:"User deleted successfully"
        });
    }catch(error:any){
        res.status(500).json({
            success:false,
            message:error.message || "Internal Server Error",
            error:error
        });
    };
};

export const userController={
    createUser,
    getAllUser,
    getOneUser,
    updateUser,
    deleteUser
}