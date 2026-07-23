import axios from "axios";
import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";

const AddEmployee = () => {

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
    const navigate = useNavigate ()

  useEffect(()=> {
    axios.
    get('http://localhost:3000/auth/category')
    .then(result => {
      if(result.data.Status) {
        setCategory(result.data.Result);
        // fetchCategories();
      }else{
        alert(result.data.Error)
      }
    }).catch(err => console.log(err))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData();
    formData.append('name', employee.name);
    formData.append('email', employee.email);
    formData.append('password', employee.password);
    formData.append('address', employee.address);
    formData.append('salery', employee.salery);
    formData.append('image', employee.image);
    formData.append('category_id', employee.category_id);

    axios.post('http://localhost:3000/auth/add_employee', formData)
    .then(result => {
        if(result.data.Status) {
          navigate('/dashboard/employee')
        }else {
          alert(result.data.Error)
        }
    })
    .catch(err => console.log(err))
  }

  return (
    <div className='d-flex justify-content-center align-items-center mt-3 '>
       <div className='p-3 rounded w-50 border'>
            <h3>Add Employee</h3>
            <form className="row g-1" onSubmit={handleSubmit}>
                <div className='col-12'>
                    <label for="inputName" className="form-label">
                        Name
                    </label> 
                    <input 
                        type="text"
                        className="form-control rounded-0"
                        id="inputName"
                        placeholder="Enter Name"
                        onChange={(e) => setEmployee({...employee, name: e.target.value})}
                    />
                </div>

                <div className='col-12'>
                    <label for="inputEmail14" className="form-label">Email</label>
                    <input 
                    type="email"
                    className="form-control rounded-0"
                    id="inputEmail14"
                    placeholder="Enter Email"
                    autoComplete="off"
                    onChange={(e) => setEmployee({...employee, email: e.target.value})}
                    />
                </div>

                <div className="col-12">
                    <label for='inputPassword4' className="form-label">
                        Password
                    </label>
                    <input 
                        type="password"
                        className='form-control rounded-0'
                        id='inputPassword4'
                        placeholder="Enter Password"
                        onChange={(e) => setEmployee({...employee, password: e.target.value})}
                    />
                    <label for="inputSalery" className="form-label">
                        salery
                    </label>
                    <input 
                        type="text"
                        className="form-control rounded-0"
                        id="inputSalery"
                        placeholder="Enter Salery"
                        autoComplete="off"
                        onChange={(e) => setEmployee({...employee, salery: e.target.value})}
                    />
                </div>

                <div className="col-12">
                    <label for="inputAdress" className="form-label">
                        Adress
                    </label>
                    <input 
                        type="text"
                        className="form-control rounded-0"
                        id="inputAdress"
                        placeholder="1234 Main st"
                        autoComplete="off"
                        onChange={(e) => setEmployee({...employee, address: e.target.value})}
                    />
                </div>
                <div className="col-12">
                    <label for="category" className="form-label">
                        Category
                    </label>
                    <select 
                        name="category" 
                        id="category" 
                        className="form-select"
                        onChange={(e) => setEmployee({...employee, category_id: e.target.value})}>
                        {category.map((c) => {
                            return <option value={c.id}>{c.name}</option>;
                        })}
                    </select>

                    {/* <select 
                        name="category" 
                        id="category" 
                        className="form-select" 
                        onChange={(e) => setEmployee({...employee, category_id: e.target.value})}>                   
                        {category.map((c, index) => (
                            <option key={index} value={c.id}>{c.name}</option>
                        ))}
                    </select> */}

                </div>
                <div className="col-12 mb-3">
                    <label className="form-label" for="inputGroupFile01">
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
                        Add Employee
                    </button>
                </div>   
            </form>
        </div>
    </div>
  );
};

export default AddEmployee



// import axios from "axios";
// import React, { useEffect, useState } from "react";

// const AddEmployee = () => {
//   const [employee, setEmployee] = useState({
//     name: "",
//     email: "",
//     password: "",
//     salary: "",
//     address: "",
//     category_id: "",
//   });
//   const [image, setImage] = useState(null);
//   const [category, setCategory] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3000/auth/category")
//       .then((result) => {
//         if (result.data.Status) {
//           setCategory(result.data.Result);
//         } else {
//           alert(result.data.Error);
//         }
//       })
//       .catch((err) => console.log(err));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("name", employee.name);
//     formData.append("email", employee.email);
//     formData.append("password", employee.password);
//     formData.append("salary", employee.salary);
//     formData.append("address", employee.address);
//     formData.append("category_id", employee.category_id);
//     formData.append("image", image); // append file separately

//     axios
//       .post("http://localhost:3000/auth/add_employee", formData)
//       .then((result) => {
//         console.log(result.data);
//         if (result.data.Status) {
//           alert("Employee added successfully!");
//         } else {
//           alert(result.data.Error || "Failed to add employee.");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         alert("Request failed");
//       });
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center mt-3">
//       <div className="p-3 rounded w-50 border">
//         <h3>Add Employee</h3>
//         <form className="row g-1" onSubmit={handleSubmit}>
//           <div className="col-12">
//             <label htmlFor="inputName" className="form-label">
//               Name
//             </label>
//             <input
//               type="text"
//               className="form-control rounded-0"
//               id="inputName"
//               placeholder="Enter Name"
//               onChange={(e) =>
//                 setEmployee({ ...employee, name: e.target.value })
//               }
//             />
//           </div>

//           <div className="col-12">
//             <label htmlFor="inputEmail14" className="form-label">
//               Email
//             </label>
//             <input
//               type="email"
//               className="form-control rounded-0"
//               id="inputEmail14"
//               placeholder="Enter Email"
//               autoComplete="off"
//               onChange={(e) =>
//                 setEmployee({ ...employee, email: e.target.value })
//               }
//             />
//           </div>

//           <div className="col-12">
//             <label htmlFor="inputPassword4" className="form-label">
//               Password
//             </label>
//             <input
//               type="password"
//               className="form-control rounded-0"
//               id="inputPassword4"
//               placeholder="Enter Password"
//               onChange={(e) =>
//                 setEmployee({ ...employee, password: e.target.value })
//               }
//             />
//           </div>

//           <div className="col-12">
//             <label htmlFor="inputSalary" className="form-label">
//               Salary
//             </label>
//             <input
//               type="text"
//               className="form-control rounded-0"
//               id="inputSalary"
//               placeholder="Enter Salary"
//               autoComplete="off"
//               onChange={(e) =>
//                 setEmployee({ ...employee, salary: e.target.value })
//               }
//             />
//           </div>

//           <div className="col-12">
//             <label htmlFor="inputAddress" className="form-label">
//               Address
//             </label>
//             <input
//               type="text"
//               className="form-control rounded-0"
//               id="inputAddress"
//               placeholder="1234 Main St"
//               autoComplete="off"
//               onChange={(e) =>
//                 setEmployee({ ...employee, address: e.target.value })
//               }
//             />
//           </div>

//           <div className="col-12">
//             <label htmlFor="category" className="form-label">
//               Category
//             </label>
//             <select
//               name="category"
//               id="category"
//               className="form-select"
//               onChange={(e) =>
//                 setEmployee({ ...employee, category_id: e.target.value })
//               }
//             >
//               <option value="">Select a category</option>
//               {category.map((c) => (
//                 <option key={c.id} value={c.id}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="col-12 mb-3">
//             <label className="form-label" htmlFor="inputGroupFile01">
//               Select Image
//             </label>
//             <input
//               type="file"
//               className="form-control rounded-0"
//               id="inputGroupFile01"
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//             />
//           </div>

//           <div className="col-12">
//             <button type="submit" className="btn btn-primary w-100">
//               Add Employee
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddEmployee;
