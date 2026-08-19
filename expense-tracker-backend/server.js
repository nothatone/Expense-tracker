require("dotenv").config();
const jwt =require("jsonwebtoken")
const express=require('express');
const cors =require('cors');
const app=express();
const pool=require('./db');
const bcrypt =require("bcrypt");
const authMiddleware =require("./middleware/authMiddleware")

app.use(cors())
app.use(express.json())
app.post("/transactions",authMiddleware, async (req,res)=>{
  try{  const{id,title,amount,type,category,date}=req.body;

    const userId = req.user.userId;

    console.log("USER ID:", userId);
        console.log("TRANSACTION:", req.body);

    await pool.query("INSERT INTO transactions (id,user_id,title,amount,type,category,date) VALUES($1,$2,$3,$4,$5,$6,$7)",
        [id,userId,title,amount,type,category,date])
    res.json({
        message:"transactions added"
    })
}
catch(error){
    console.log(error)
    res.status(500).json({
        message:"unable to connect"
    })
}
})
app.get("/transactions",authMiddleware, async (req,res)=>{
    const result = await pool.query("SELECT *FROM transactions where user_id=$1",
        [req.user.userId]
    );

    const transactions=result.rows.map(transaction=>({
        ...transaction,
        amount:Number(transaction.amount)  
        }))
    res.json(transactions)

})
app.put("/transactions/:id",authMiddleware,async (req,res)=>{
    const {id}=req.params
    const {title,amount,type,category,date} =req.body;
    const userId=req.user.userId;
    await pool.query("UPDATE transactions SET title=$1,amount=$2,type=$3,category=$4,date=$5 WHERE id=$6 and user_id=$7",[title,amount,type,category,date,id,userId])
    res.json({
        message:"transaction updated"
    })})
app.delete("/transactions/:id",authMiddleware,async (req,res)=>{   
    const {id}=req.params
    const userId=req.user.userId
   const result= await pool.query("DELETE from transactions WHERE id=$1 and user_id=$2",[id,userId])
    if(result.rowCount==0){
        return res.status(404).json({
            message:"transaction not found"
        })
    }
    res.json({
        message:"Deleted"
    })
} )
app.post("/users/register",async (req,res)=>{
  try{
    const {name, email, password}= req.body;

    if(!name || !email || !password ){
        return res.status(400).json({
            message:"All fields are required"
        })
    }
    const hashedPassword = await bcrypt.hash(password,10)
    await pool.query("INSERT INTO users(name, email, password_hash) VALUES($1,$2,$3)",
        [name,email,hashedPassword]
    )
    res.json({
        message:"User registered Successfully"
    })
} catch(error){
    console.log(error)
    if(error.code==23505){
        return res.status(400).json({
            message:"Email is already registered"
        })
    }
    res.status(500).json({
        message:"Unable to register user"
    })
}

})
app.post("/users/login", async (req,res)=>{

try{
    const {email , password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            message:"Email and passwords are required"
        })
    }
    const result= await pool.query("SELECT * FROM users WHERE email=$1",
        [email]
    );
    if(result.rows.length===0){
        return res.status(401).json({
            message:"Invalid email or password"
        })
    }
    const user= result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if(!passwordMatch){
        return res.status(401).json({
            message:"Invalid email or password"
        })
    }

    const token = jwt.sign(
        {userId :user.id},  
        process.env.JWT_SECRET,
        {expiresIn : "1h"}
    )
    res.json({
        message:"Login successful",
        token
    })
}
catch(error){
    console.log(error)
    res.status(500).json({
        message:"Unable to Login"
    })
}

})

app.get("/users/me",authMiddleware,async(req,res)=>{
   try
   { const userId=req.user.userId;
    const result = await pool.query("SELECT name FROM users WHERE id=$1",[userId])
    res.json(result.rows[0])
   }
   catch(error){
        console.log(error)
        res.status(500).json({
            message:"unable to get user"
        })
   }
})


app.listen(5002,()=>{
    console.log("port number 5002")
})