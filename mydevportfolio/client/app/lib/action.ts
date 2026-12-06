'use server'

export async function requestdocs(initialState: any, formData:FormData) {
    const rawFormData = {
        email: formData.get("email"),
        docs: formData.getAll("docs") // returns [] strings
    } 

    // console.log("this is rawFormData");
    // console.log(rawFormData);
    if (!rawFormData.email || rawFormData.docs.length == 0) {
        return {success: false, msg:"Invalid input" };
    }
    let data: {success: boolean; msg?: string} | null = null;
    try {
        const response =await fetch(`${process.env.BACKEND_API}/api/docs`, {
            method: "POST",
            headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(rawFormData),
        });
        // console.log("response");
        // console.log(response);
        data = await response.json();
        // console.log("backend result");
        // console.log(data);
        // backend result
        // { success: true, msg: 'email sent successfully' }

        // console.log(response)

        if (!response.ok) {
            return { success: false, msg: data?.msg ?? `Request failed (${response.status})` };
        }

        return { success: true, msg: data?.msg ?? 'Email request sent successfully' };

    
    } catch (err) {
        console.log(`Error: ${err}`);
        return {success: false, msg:"Failed to send email"};
    }
}


export async function contactme(initialState: any, formData:FormData) {

    let data : {success: boolean, msg: string} | null = null;
    try {
        const userEmail = formData.get("email");
        const name = formData.get("name");
        const message = formData.get("projectInfo");
        const phoneNumber = formData.get("phoneNumber");


        if (!userEmail || !name || !message || !phoneNumber) {
            return {success: false, msg: "Invalid input ensure all fields are filled!"};
        }

        console.log("contactme");
        // console.log(`userEmail: ${userEmail}\nname: ${name}\nmessage: ${message}\nphoneNumber: ${phoneNumber}`);
        // console.log(`BACKEND_API: ${process.env.BACKEND_API}`);
        const response = await fetch(`${process.env.BACKEND_API}/api/emails`, {
            method: "POST",
            body: JSON.stringify({userEmail: userEmail, name: name, message: message, phoneNumber: phoneNumber}),
            headers: {"Content-Type": "application/json"}
        });

        data = await response.json();
        // console.log("this is data from BACKEND_API");
        // console.log(data); // { status: 'success', msg: 'Email successfully sent.' }
        if (!response.ok) {
            return {success: false, msg: "Failed to contact! Email developer through email @ alsongadizo@gmail.com"};
        }

        return {success: true, msg: "Email received successfully"}

    } catch(err:any) {
        console.log(`Error: ${err}`);
        console.log(err.cause);
        return {success: false, msg: "Failed Try Again"}
    }
}