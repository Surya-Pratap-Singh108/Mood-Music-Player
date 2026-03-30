import React from 'react'

const FormGroup = ({label,type,name,placeholder,onChange}) => {
  return (
        <div className="form-group">
            <label htmlFor={label}>{name}</label>
            <input
            onChange={onChange}
            type={type} id={label} placeholder={placeholder} required/>
          </div>
  )
}

export default FormGroup
