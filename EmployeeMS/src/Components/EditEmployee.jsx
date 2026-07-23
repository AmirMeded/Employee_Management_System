import axios from "axios";
import React, { useEffect, useState } from 'react'
import {useParams, useNavigate} from 'react-router-dom'

const EditEmployee = () => {
    const {id} = useParams()
    const navigate = useNavigate()
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        password: "",
        salery: "",
        address: "",
        category_id: "",
        image: "",
    });
    const [category, setCategory] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/auth/category')
        .then(result => {
            if(result.data.Status) {
                setCategory(result.data.Result);
            } else {
                alert(result.data.Error)
            }
        }).catch(err => console.log(err))

        axios.get('http://localhost:3000/auth/employee/'+id)
        .then(result => {
            if(result.data.Status) {
                setEmployee({
                    ...result.data.Result[0],
                    password: "" // Don't display the hashed password
                });
            } else {
                alert(result.data.Error)
            }
        }).catch(err => console.log(err))
    }, [id])

    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('name', employee.name)
        formData.append('email', employee.email)
        formData.append('password', employee.password)
        formData.append('address', employee.address)
        formData.append('salery', employee.salery)
        formData.append('category_id', employee.category_id)
        if(employee.image instanceof File) {
            formData.append('image', employee.image)
        }

        axios.put(`http://localhost:3000/auth/edit_employee/${id}`, formData)
        .then(result => {
            if(result.data.Status) {
                navigate('/dashboard/employee')
            } else {
                alert(result.data.Error)
            }
        })
        .catch(err => console.log(err))
    }

    return (
        <div className='d-flex justify-content-center align-items-center mt-3 '>
            <div className='p-3 rounded w-50 border'>
                <h3>Edit Employee</h3>
                <form className="row g-1" onSubmit={handleSubmit}>
                    <div className='col-12'>
                        <label htmlFor="inputName" className="form-label">
                            Name
                        </label> 
                        <input 
                            type="text"
                            className="form-control rounded-0"
                            id="inputName"
                            placeholder="Enter Name"
                            value={employee.name}
                            onChange={(e) => setEmployee({...employee, name: e.target.value})}
                        />
                    </div>

                    <div className='col-12'>
                        <label htmlFor="inputEmail14" className="form-label">Email</label>
                        <input 
                            type="email"
                            className="form-control rounded-0"
                            id="inputEmail14"
                            placeholder="Enter Email"
                            autoComplete="off"
                            value={employee.email}
                            onChange={(e) => setEmployee({...employee, email: e.target.value})}
                        />
                    </div>

                    <div className="col-12">
                        <label htmlFor='inputPassword4' className="form-label">
                            Password
                        </label>
                        <input 
                            type="password"
                            className='form-control rounded-0'
                            id='inputPassword4'
                            placeholder="Enter Password"
                            onChange={(e) => setEmployee({...employee, password: e.target.value})}
                        />
                        <label htmlFor="inputSalery" className="form-label">
                            Salary
                        </label>
                        <input 
                            type="text"
                            className="form-control rounded-0"
                            id="inputSalery"
                            placeholder="Enter Salary"
                            autoComplete="off"
                            value={employee.salery}
                            onChange={(e) => setEmployee({...employee, salery: e.target.value})}
                        />
                    </div>

                    <div className="col-12">
                        <label htmlFor="inputAdress" className="form-label">
                            Address
                        </label>
                        <input 
                            type="text"
                            className="form-control rounded-0"
                            id="inputAdress"
                            placeholder="1234 Main st"
                            autoComplete="off"
                            value={employee.address}
                            onChange={(e) => setEmployee({...employee, address: e.target.value})}
                        />
                    </div>
                    <div className="col-12">
                        <label htmlFor="category" className="form-label">
                            Category
                        </label>
                        <select 
                            name="category" 
                            id="category" 
                            className="form-select"
                            value={employee.category_id}
                            onChange={(e) => setEmployee({...employee, category_id: e.target.value})}>
                            {category.map((c) => {
                                return <option key={c.id} value={c.id}>{c.name}</option>;
                            })}
                        </select>
                    </div>
                    <div className="col-12 mb-3">
                        <label className="form-label" htmlFor="inputGroupFile01">
                            Select Image
                        </label>
                        <input
                            type="file"
                            className="form-control rounded-0"
                            id="inputGroupFile01"
                            name="image"
                            onChange={(e) => setEmployee({...employee, image: e.target.files[0]})} 
                        />
                    </div>
                    <div className="col-12">
                        <button type="submit" className="btn btn-primary w-100">
                            Update Employee
                        </button>
                    </div>   
                </form>
            </div>
        </div>
    )
}

export default EditEmployee;