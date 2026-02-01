import UserModel from '../Model/userModel.js';

export const createUserController=async(req,res)=>{
    try{
        const {name,email,password,role}=req.body;
        const userId=await UserModel.createUser({name,email,password,role});
        res.status(201).json({
            message:"User created successfully",userId
        });

    }catch(err){
        res.status(500).json({error: err.message});
    }
}

export const getAllUsersController=async(req,res)=>{
    try{
        const users=await UserModel.getAllUsers();
        res.json(users);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
}

export const getUserByIdController=async(req,res)=>{
    try{
        const user=await UserModel.getUserById(req.params.id);
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.json(user);

    }catch(err){
        res.status(500).json({error:err.message});
    }
}

export const updatePasswordController=async(req,res)=>{
    try{
        const {password}=req.body;
        const updated=await UserModel.updatePassword(req.params.id,password);
        if(!updated){
            return res.status(404).json({message:"User not found"});
        }
        else{
            res.json({message:"Password updated successfully"});
        }
        
    }catch(err){
        res.status(500).json({error:err.message});
    }
}

export const updateRoleController=async (req,res) => {
    try{
        const { role } = req.body
        const updatedRole = await UserModel.updateRole(req.params.id, { role });
        if (!updatedRole) {
            res.status(404).json({ message: 'User not found' });
        }
        else{
            res.json({ 
                message: 'Role updated successfully'
             })
        }
    }catch(err){
        res.status(500).json({error: err.message})
    }
}

export const deleteUserController=async(req,res)=>{
    try{
        const deleted=await UserModel.deleteUser(req.params.id);
        if(!deleted){
            return res.status(404).json({message:"User not found"});
        }
        else{
            res.json({message:"User deleted successfully"});
        }
    }catch(err){
        res.status(500).json({error:err.message});
    }
}
