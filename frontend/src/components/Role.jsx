import React from 'react'
import "./Role.css";
import { User, BookOpen } from "lucide-react";

const Role = ({onSelect}) => {
  return (
    <div className='role-container'>
      <div className='role-card'>
        <h2 className='role-title'>WHO ARE YOU</h2>
        <p className='role-subtitle'>Please choose your role to continue</p>
        <div className='option'>
            <div className='role-optional'>
                <User size={40} />
                <h3>User</h3>
                <p>Borrow and explore books</p>
                <button onClick={ () => onSelect("user")}>Continue</button>
            </div>
            <div className='role-optional'>
                <BookOpen size={40} />
                <h3>Librarian</h3>
                <p>Manage library system</p>
                <button onClick={() => onSelect("librarian")}>Continue</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Role;
