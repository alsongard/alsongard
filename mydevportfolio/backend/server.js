const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config(); 
const cors = require("cors");
const transporter = require("./nodemailer_config.js")

const app = express();

const PORT = process.env.PORT || 5000;
const corsOptions = {
	origin: (origin, callback)=>
	{
		if (process.env.NODE_ENV !== "production") // checks the environment at which t's running
		{
			console.log(`[DEV] Allowing origin: ${origin}`)
			return callback(null, true);
		}
		if (!origin)
		{
			return callback(null,true); // remember second argument: returns true(permit domain) or false(permit domain) 
		}
		const allowedDomains = ["http://localhost:3000", "https://alsongard.vercel.app"]

		if (allowedDomains.includes(origin))// not equal the indexOf() method returns -1 if no value ns found in the array
		{
			return callback(null, true); // firstArgument: if we are expecting an error set this value as shown in else statemetn
			// second argument: boolean value which indeicates if the origin is allowed(true) : on not allowed(false)
		}
		else
		{
			callback(new Error(`Origin: ${origin} not allowed by cors`));
		}
	},
	methods:["POST", "OPTIONS"],
	credentials:true,
	allowedHeaders: ['Content-Type']
};


app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({extended:false}));

app.get("/", (req, res) => {
  res.status(200).send("<h1>Hello from the backend server !</h1>");
});

app.post("/api/emails", async (req, res)=>{
	console.log("Running api/emails");

    const {message, userEmail, name, phoneNumber} = req.body;
    if(!message || !userEmail || !name || !phoneNumber)
	{
		return res.status(400).json({success:false, msg:"Invalid Input"})
	}
    const userData = {
        from: process.env.GMAIL_APP_USER,
        to: process.env.GMAIL_APP_USER, // to is to your email not the sender 
        subject: `Subject: Project Request from ${name}`,
        text: `phoneNumber: ${phoneNumber}\nMessage: ${message}`,
        replyTo: userEmail
    }
	console.log("userData");
	// console.log(userData);


	try {
		const result = await transporter.sendMail(userData);
	
		const result_array = result.response.split(" ");
		
		if (result_array[0] == '250')
		{
			console.log("Email sent to developer");
			let my_new_email = {
				from: process.env.GMAIL_APP_USER,
				to: userEmail,
				subject: `Subject: email recieved`,
				text: "Your email has been received. I will get back to you."
			}
			const new_email_response = await transporter.sendMail(my_new_email);
			console.log("Email sent to userEmail for notification");
			return res.json({status:"success", msg:"Email successfully sent."});
		}
		else
		{
		  return res.status(200).json({status:"false", msg:"Email not received."})
		}

	} catch(err) {
		console.log(`Error sending email from contact: ${err}`);
		return res.status(500).json({success: false, msg: "Contact Form not working! Try again"});
	}
})

app.post("/api/docs", async (req, res)=>{
	const {email, docs} = req.body;
	// console.log(`email: ${email}`);
	// console.log(`docs: ${docs}`);
	// console.log(`GMAIL_APP_USER : ${process.env.GMAIL_APP_USER}`);
	// console.log(`ANOTHER_APP_PASSWORD : ${process.env.ANOTHER_APP_PASSWORD}`);
	try {
		if (!email | !docs) {
			return res.status(400).json({success:false, msg: "Invalid input"})
		}
	
		const resume_cv_request = {
			from: process.env.GMAIL_APP_USER,
			to: process.env.GMAIL_APP_USER, // to is to your email not the sender 
			subject: `Subject: Request CV/Resume `,
			text: `Hi, I am requesting if you could share your ${docs} to my email account: ${email}.`,
			replyTo: email
		}
	
		// console.log(`email to be sent`);
		// console.log(resume_cv_request);
	

		const result = await transporter.sendMail(resume_cv_request);
		// console.log("this is result from nodemailer");
		// console.log(result);

		const result_array = result.response.split(" ");

		if (result_array[0] == '250') {
			console.log('email sent successfully');
			return res.status(200).json({success:true, msg: "email sent successfully"});
		}

	} catch(err) {
		console.log(`Error: ${err}`);
		return res.status(400).json({success:false});
	}
})

// app.listen(PORT, () => {
// 	console.log(`Server is running on http://localhost:${PORT}`);
// });


module.exports = app;

/*
this is result from nodemailer
{
  accepted: [ '' ],
  rejected: [],
  ehlo: [
    'SIZE 35882577',
    '8BITMIME',
    'AUTH LOGIN PLAIN XOAUTH2 PLAIN-CLIENTTOKEN OAUTHBEARER XOAUTH',
    'ENHANCEDSTATUSCODES',
    'PIPELINING',
    'CHUNKING',
    'SMTPUTF8',
    'LIMITS MAILMAX=1000 RCPTMAX=100'
  ],
  envelopeTime: 200,
  messageTime: 613,
  messageSize: 433,
  response: '250 2.0.0 OK  1796507221 a640c23a62f3a-c525afa332csm280342166b.0 - gsmtp',
  envelope: { from: '', to: [ '' ] },
  messageId: '<8f709328-5a49-a7ee-a103-b9defa784f86@gmail.com>'
}
*/