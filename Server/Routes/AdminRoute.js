import express from 'express'
import con from '../utils/db.js'
// import Login from '../../EmployeeMS/src/Components/Login.jsx'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import multer from "multer";
import path from "path";


const router = express.Router()

router.post('/adminlogin',(req, res) => {
    const sql = "SELECT * from admin where email =? and password=?"
    con.query(sql,[req.body.email, req.body.password], (err, result) => {
        if(err) return res.json({loginStatus: false, Error:"Query error"});
        if(result.length > 0) {
            const email = result[0].email;
            const token = jwt.sign(
                {role: "admin", email: email},
                 "jwt_secret_key",
                  {expiresIn: 'Id'}
                  
                );
                res.cookie('token', token)
                return res.json({loginStatus: true});
        }else {
            return res.json({loginStatus: false, Error:"wrong email and password"});
        }
    });
});

router.get('/category', (req, res) =>{
    const sql = "SELECT * FROM category";
    con.query(sql, (err, result) =>{
        if (err) return res.json({Status: false, Error: "Query Error"});
        return res.json({Status: true, Result: result});
    });
});


router.post('/add_category', (req,res) => {
    const sql = "INSERT INTO category (`name`) VALUES (?)"
    con.query(sql, [req.body.category], (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"})
        return res.json({Status: true})
    });
});

// image upload 
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'Public/Images')
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))
    }
})
const upload = multer({
    storage: storage
})
// end image eupload

router.post('/add_employee',upload.single('image'), (req,res) => {
    const sql = `INSERT INTO employee 
    (name, email, password, address, salery, image, category_id) 
    VALUES (?)`;
    bcrypt.hash(req.body.password.toString(),10,(err, hash) => {
        if(err) return res.json({Status: false, Error: "Query Error"})
            const values =[
                req.body.name,
                req.body.email,
                hash,
                req.body.address,
                req.body.salery,
                req.file.filename,
                req.body.category_id
            ]
            con.query(sql, [values], (err, result) => {
                if (err) return res.status(400).json({Status: false, Error: err});
                return res.status(200).json({Status: true});
            })
    })
})

// GET all employees
router.get('/employee', (req, res) => {
    const sql = "SELECT * FROM employee";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Status: false, Error: "Query Error" });
        return res.json({ Status: true, Result: result });
    });
});


router.get('/employee/:id', (req, res) =>{
    const id = req.params.id;
    const sql = "SELECT * FROM employee WHERE id = ?";
    con.query(sql, [id], (err, result) =>{
        if (err) return res.json({Status: false, Error: "Query Error"});
        return res.json({Status: true, Result: result});
    });
});


// edit_employee route in the backend
router.put('/edit_employee/:id', upload.single('image'), (req, res) => {
    const id = req.params.id;
    const sql = `UPDATE employee SET 
        name = ?, 
        email = ?, 
        address = ?, 
        salery = ?, 
        category_id = ?
        ${req.file ? ', image = ?' : ''}
        ${req.body.password ? ', password = ?' : ''}
        WHERE id = ?`;
    
    const values = [
        req.body.name,
        req.body.email,
        req.body.address,
        req.body.salery,
        req.body.category_id
    ];

    if(req.file) {
        values.push(req.file.filename);
    }

    if(req.body.password) {
        bcrypt.hash(req.body.password.toString(), 10, (err, hash) => {
            if(err) return res.json({Status: false, Error: "Password hash error"});
            values.push(hash);
            
            values.push(id);
            con.query(sql, values, (err, result) => {
                if(err) return res.json({Status: false, Error: "Query error"});
                return res.json({Status: true});
            });
        });
    } else {
        values.push(id);
        con.query(sql, values, (err, result) => {
            if(err) return res.json({Status: false, Error: "Query error"});
            return res.json({Status: true});
        });
    }
});


router.delete('/delete_employee/:id', (req, res) =>{
    const id = req.params.id;
    const sql = "delete from employee where id = ?"
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"+err})
        return res.json({Status: true, Result:result})
    })
})

router.get('/admin_count', (req,res) => {
    const sql = "select count(id) as admin  from admin";
    con.query(sql, (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"+err})
        return res.json({Status: true, Result:result})
    })
})


router.get('/admin_count', (req,res) => {
    const sql = "select count(id) as admin  from admin";
    con.query(sql, (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"+err})
        return res.json({Status: true, Result:result})
    })
})

router.get('/employee_count', (req,res) => {
    const sql = "select count(id) as employee  from employee";
    con.query(sql, (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"+err})
        return res.json({Status: true, Result:result})
    })
})

router.get('/salary_count', (req,res) => {
    const sql = "select sum(salary) as salary  from employee";
    con.query(sql, (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"+err})
        return res.json({Status: true, Result:result})
    })
})

router.get('/admin_records', (req, res) => {
    const sql = "select * from admin"
    con.query(sql, (err, result) => {
        if (err) return res.json({Status: false, Error: "Query Error"+err})
        return res.json({Status: true, Result:result})
    })
})

router.get('/logout', (req, res) => {
    res.clearCookies('token')
    return res.json({Status: true})
})




export {router as adminRouter}
