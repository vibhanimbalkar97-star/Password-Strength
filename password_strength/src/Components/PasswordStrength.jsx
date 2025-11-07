import React, { useState } from 'react'
import './PasswordStrength.css'

// ✅ Export this so it can be tested 
export const checkPasswordStrength = (pwd) => {
  const checks = [
    pwd.length >= 8,
    /[A-Z]/.test(pwd), //at least one uppercase letter
    /[a-z]/.test(pwd), //at lease one lowercase letter
    /[0-9]/.test(pwd), //at lease one digit
    /[^A-Za-z0-9]/.test(pwd), //at least one special character
  ]

  const passed = checks.filter(Boolean).length;
  if (passed === 1) return 'Level 1';
  if (passed >= 2 && passed <= 3) return 'Level 2';
  if (passed >= 3 && passed <= 8) return 'Level 3';
  return 'Weak Password';
}

const PasswordStrength = () => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState('');

  const handleCheckStrength = () => {
    setStrength(checkPasswordStrength(password));
  }

  return (
    <div>
      <h2>Password Strength Checker</h2>
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleCheckStrength}>Check Strength</button>
      {strength != null && (
        <div className='strength'>
          Strength: {strength}
        </div>
      )}
    </div>
  )
}

export default PasswordStrength