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
        const response =await fetch("http://localhost:5000/api/docs", {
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