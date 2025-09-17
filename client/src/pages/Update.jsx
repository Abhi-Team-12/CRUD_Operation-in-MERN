import React, {useState, useEffect} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import axios from 'axios';


const Update = () => {
  const {id} = useParams()
  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [phone, setPhone] = useState()
  const navigate = useNavigate();
  useEffect(() => {
    axios.get('http://localhost:3001/getuser/' + id)
      .then(res => {
        console.log(res)
        setName(res.data.name)
        setEmail(res.data.email)
        setPhone(res.data.phone)
      })
      .catch(err => console.log(err));
  }, []);
  const Update = (e) => {
    e.preventDefault();
    axios.put('http://localhost:3001/update/' + id, {name, email, phone})
      .then(res => {
        console.log(res)
        navigate('/')
      })
      .catch(err => console.log(err));
  }
  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
      <div className='w-50 bg-white rounded p-3'>
        <form onSubmit={Update}>
          <h2>Update User</h2>
          <div className='mb-2'>
            <label htmlFor='Name'>Name</label>
            <input type='text' placeholder='Enter Name' className='form-control'
              value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className='mb-2'>
            <label htmlFor='Email'>Email</label>
            <input type='email' placeholder='Enter Email' className='form-control'
              value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className='mb-2'>
            <label htmlFor='Phone'>Phone</label>
            <input type='number' placeholder='Enter Phone' className='form-control'
              value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <button className='btn btn-success'>Update</button>
        </form>
      </div>
    </div>
  )
}

export default Update