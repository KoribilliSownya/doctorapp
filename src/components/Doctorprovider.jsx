import React, { Children, useContext } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'


export const DoctorContext=createContext()
function Doctorprovider({children}) {
     const [newdoctor, setNewdoctor] = useState(null);
      async function deldata(id) {
    axios.delete(`https://doc-back.onrender.com/doctors/${id}`)
    alert(id,'deleted successfully')
    setNewdoctor('deleted')
  }
  async function update(id) {
    let data={
      name:'Peter',
      age:40,
      salary:57890,
      specialization:'lungs'
    }
    axios.put(`https://doc-back.onrender.com/doctors/${id}`,data)
    alert(id+ 'updated')
    setNewdoctor('updated')
  }
  return (
    <DoctorContext.Provider value={{
        newdoctor,setNewdoctor,deldata,update
    }}>
        {children}
        </DoctorContext.Provider>
  )
}

export default Doctorprovider