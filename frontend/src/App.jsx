import { useEffect, useRef, useState } from 'react';
import { imgurl, callApi } from './lib';
import './App.css';

const App = () => {
    const [isSignin, setIsSignIn] = useState(true);
    const finput = useRef(null);

    // Sign In field refs
    const signinEmail = useRef(null);
    const signinPassword = useRef(null);

    // Sign Up field refs
    const signupName = useRef(null);
    const signupMobile = useRef(null);
    const signupEmail = useRef(null);
    const signupPassword = useRef(null);
    const signupRePassword = useRef(null);
    const signupRole = useRef(null);

    // Auto-focus the first input field on load or when switching windows
    useEffect(() => {
        if (finput.current) {
            finput.current.focus();
        }
    }, [isSignin]);

    function switchWindow() {
        setIsSignIn(prev => !prev);
    }

    function signin() {
        const email = signinEmail.current.value.trim();
        const password = signinPassword.current.value.trim();

        if (!email || !password) {
            alert("Please enter email and password.");
            return;
        }

        callApi("POST", "/api/login", { email, password }, null, (data) => {
            if (data && data.token) {
                localStorage.setItem("token", data.token);
                alert("Login successful!");
            } else {
                alert(data.detail + " Login failed");
            }
        });
    }

    function signup() {
        const name = signupName.current.value.trim();
        const mobile = signupMobile.current.value.trim();
        const email = signupEmail.current.value.trim();
        const password = signupPassword.current.value.trim();
        const rePassword = signupRePassword.current.value.trim();
        const role = signupRole.current.value;

        if (!name || !mobile || !email || !password || !rePassword || !role) {
            alert("Please fill in all fields.");
            return;
        }

        if (password !== rePassword) {
            alert("Passwords do not match.");
            return;
        }

        // Payload keys must match schemas.py exactly
        const payload = { name, mobile, email, password, role };

        callApi("POST", "/api/register", payload, null, (data) => {
            if (data && data.success) {
                alert("Registration successful! Please sign in.");
                setIsSignIn(true);
            } else {
                alert(data.detail + " Registration failed");
            }
        });
    }return (
        <div className='app'>
            <div className='container' key={isSignin ? "signin" : "signup"}>
                <div className='container-header'>
                    <label>{isSignin ? "Login" : "Create Account"}</label>
                    <img src={`${imgurl}logo.png`} alt='Micro Task Hub Logo' />
                </div>
                
                <div className='container-content'>
                    {isSignin ? (
                        <>
                            <label>Email Address*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}user.png`} alt='' />
                                <input 
                                    type='text' 
                                    ref={(el) => { finput.current = el; signinEmail.current = el; }} 
                                    placeholder='Enter email id' 
                                    autoComplete='off' 
                                />
                            </div>
                            <label>Password*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}padlock.png`} alt='' />
                                <input type='password' ref={signinPassword} placeholder='Enter password' />
                            </div>
                            <p>Forgot <span>Password?</span></p>
                            <button onClick={signin}>Login </button>
                            <label className="switch-label" onClick={switchWindow}>
                                Don't have an account? <span>Sign up</span>
                            </label>
                        </>
                    ) : (
                        <>
                            <label>Full Name*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}user.png`} alt='' />
                                <input 
                                    type='text' 
                                    ref={(el) => { finput.current = el; signupName.current = el; }} 
                                    placeholder='Enter full name' 
                                    autoComplete='off' 
                                />
                            </div>

                            <label>Mobile Number*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}user.png`} alt='' />
                                <input type='text' ref={signupMobile} placeholder='Enter mobile number' autoComplete='off' />
                            </div>

                            <label>Email Address*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}user.png`} alt='' />
                                <input type='text' ref={signupEmail} placeholder='Enter email id' autoComplete='off' />
                            </div>

                            <label>Role*</label>
                            <div className='input-group select-group'>
                                <img src={`${imgurl}user.png`} alt='' />
                                <select ref={signupRole} defaultValue="user">
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                    <option value="manager">Manager</option>
                                </select>
                            </div>

                            <label>Password*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}padlock.png`} alt='' />
                                <input type='password' ref={signupPassword} placeholder='Enter password' />
                            </div><label>Re-type Password*</label>
                            <div className='input-group'>
                                <img src={`${imgurl}padlock.png`} alt='' />
                                <input type='password' ref={signupRePassword} placeholder='Re-type your password' />
                            </div>

                            <button onClick={signup}>Register</button>
                            <label className="switch-label" onClick={switchWindow}>
                                Already have an account? <span>Sign in</span>
                            </label>
                        </>
                    )}
                </div>
                <div className='container-footer'>
                    Copyright S9-80160 @ 2026. All rights reserved.
                </div>
            </div>
        </div>
    );
}

export default App;