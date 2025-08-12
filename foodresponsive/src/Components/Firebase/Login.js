// Filename - login.js
import React, { useState } from "react";
import './Login.css'
import { auth } from './Firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
const Login = () => {
    const [phoneNumber, setphoneNumber] = useState('+923009818014');
//   const [hasFilled, setHasFilled] = useState(false);
  const [otp, setOtp] = useState('');

  const generateRecaptcha = () => {
	console.log("entered recap");
    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {});
	console.log("after gen recap");
    let appVerifier = window.recaptchaVerifier;
	console.log("app verify", appVerifier);
    signInWithPhoneNumber(auth, phoneNumber, appVerifier)
      .then((confirmationResult) => {
		console.log("confir result", confirmationResult);
        // SMS sent. Prompt user to type the code from the message, then sign the
        // user in with confirmationResult.confirm(code).
        window.confirmationResult = confirmationResult;
		console.log("end of func")
      }).catch((error) => {
        // Error; SMS not sent
        console.log("error in generate and send otp",error);
      });
  }

//   const handleSend = (event) => {
//     event.preventDefault();
//     setHasFilled(true);
//     generateRecaptcha();
// 	console.log("after gen recap");
//     let appVerifier = window.recaptchaVerifier;
// 	console.log("app verify", appVerifier);
//     signInWithPhoneNumber(auth, phoneNumber, appVerifier)
//       .then((confirmationResult) => {
// 		console.log("confir result", confirmationResult);
//         // SMS sent. Prompt user to type the code from the message, then sign the
//         // user in with confirmationResult.confirm(code).
//         window.confirmationResult = confirmationResult;
//       }).catch((error) => {
//         // Error; SMS not sent
//         console.log(error);
//       });
//   }
  
  const verifyOtp = () => {
	console.log("otp event", otp);

    if (otp.length === 6) {
      // verifu otp
      let confirmationResult = window.confirmationResult;
	  console.log("confir res", confirmationResult);
      confirmationResult.confirm(otp).then((result) => {
        // User signed in successfully.
		console.log("user res", user);
        let user = result.user;
        console.log(user);
        alert('User signed in successfully');
        // ...
      }).catch((error) => {
        // User couldn't sign in (bad verification code?)
        // ...
        alert('User couldn\'t sign in (bad verification code?)');
      });
    }
  }

	return (
		<div style={{ marginTop: "150px" }}>
			<center>
				<div 
				>
					<input className="Phone-Input"
						value={phoneNumber}
						onChange={(e) => {
							setphoneNumber(e.target.value);
						}}
						placeholder="phone number"
					/>
					<br />
					<br />
					<div id="recaptcha-container"></div>
					<button className="Phone-btn" onClick={generateRecaptcha}>
						Send OTP
					</button>
				</div>
				<div
				>
					<input className="Phone-Input"
						type="text"
						placeholder={"Enter your OTP"}
						onChange={(e) => {
							setOtp(e.target.value);
						}}
					></input>
					<br />
					<br />
					<button className="Button" onClick={verifyOtp}>
						Verify
					</button>
				</div>
			</center>
		</div>
	);
};

export default Login;
