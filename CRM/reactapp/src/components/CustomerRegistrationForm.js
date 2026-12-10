import React, { useState } from 'react';
import { apiPost } from '../utils/api';
import './CustomerRegistrationForm.css';

const CustomerRegistrationForm = () => { 
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [customerType, setCustomerType] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const validate = () => {
        const e = {}; 
      if (!firstName.trim()) e.firstName = 'First name is required';
      if (!lastName.trim()) e.lastName = 'Last name is required'; 
      if (!email.trim()) e.email = 'Email is required'; 
      if (!customerType) e.customerType = 'Customer type is required'; 
          setErrors(e);  
          return Object.keys(e).length === 0; 
  }; 
  const handleSubmit = async (ev) => { 
      ev.preventDefault();
      setApiError(''); 
      setSuccess(false); 
      if (!validate()) return;  
    try {  
      const payload = {   
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phoneNumber: phoneNumber.trim(), 
          customerType,
      };
    await apiPost('/api/customers', payload);
      setSuccess(true);    
      setFirstName('');  
      setLastName(''); 
      setEmail('');
      setPhoneNumber(''); 
      setCustomerType('');  
      setErrors({}); 
    }
    catch (err) { 
      const msg = (err && err.message) || 'Error creating customer'; 
        setApiError(msg);
    }
  }; 
  const handleReset = () => {  
      setFirstName('');  
      setLastName('');  
      setEmail('');  
      setPhoneNumber(''); 
      setCustomerType('');  
      setErrors({});
      setApiError(''); 
      setSuccess(false);
  };
return (
      <form>     
      <h2>Register Customer</h2>  
      <div>        
      <label>First Name</label>  
      <input  data-testid="firstName-input"    
              value={firstName}          
              onChange={(e) => setFirstName(e.target.value)}    
              placeholder="Enter first name" />     
        {errors.firstName && 
        <div data-testid="firstName-error">{errors.firstName}</div>
        }    
        </div>
        <div>        
        <label>Last Name</label>     
        <input  data-testid="lastName-input"   
                value={lastName}          
                onChange={(e) => setLastName(e.target.value)}    
                placeholder="Enter last name" />      
        {errors.lastName && <div data-testid="lastName-error">{errors.lastName}</div>}     
        </div>  
        <div>   
        <label>Email</label>   
        <input  data-testid="email-input" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}          
                placeholder="Enter email"  />   
        {errors.email && <div data-testid="email-error">{errors.email}</div>}   
        </div>      
        <div>        
        <label>Phone Number</label>     
        <input  data-testid="phone-input"          
                value={phoneNumber}    
                onChange={(e) => setPhoneNumber(e.target.value)}      
                placeholder="Enter phone number"        />  
        </div>      
        <div>   
        <label>Customer Type</label>   
        <select data-testid="customerType-select"         
                value={customerType}          
                onChange={(e) => setCustomerType(e.target.value)}  >  
        <option value="">Select</option>          
        <option value="REGULAR">REGULAR</option>  
        <option value="PREMIUM">PREMIUM</option>          
        <option value="VIP">VIP</option>
        </select> {errors.customerType && <div data-testid="customerType-error">{errors.customerType}</div>}   
        </div> {apiError && <div data-testid="api-error">{apiError}</div>}      
        {success && <div data-testid="success-msg">Customer created successfully</div>}    
        <div style={{ marginTop: 8 }}>        
        <button type="button" data-testid="submit-btn" onClick={handleSubmit}>Register</button>        
        <button type="button" data-testid="reset-btn" onClick={handleReset} style={{ marginLeft: 8 }}>Reset</button>      
        </div>    
        </form>  
  );
};
export default CustomerRegistrationForm;
