"use client"; // using use client as this form requires client(user) interaction, useState

import {useEffect, useState} from "react";
import { contactme } from "@/app/lib/action";
import { useActionState } from "react";
function Contact()
{
    const [state, formAction, isPending] = useActionState(contactme, null);
    const [showMsg, setShowMsg] = useState(false);

    useEffect(()=>{
        if (!state) return;
        setShowMsg(true);
        const t = setTimeout(()=> setShowMsg(false), 5000);
        return ()=> clearTimeout(t)
    }, [state])
    return (
        <section className=" py-[100px] dark:bg-black dark:text-white">
            <h2 className="text-center text-[30px]">Contact Me</h2>
            <form action={formAction} className="text-black flex flex-col w-[50%] mx-auto  ">
                <label>Enter Name</label>
                <input name='name'  className="border-[2px] dark:text-white py-[2.5px] px-[3px] outline-none border-sky-300 rounded-md " type='text' placeholder="Name..."/>
                <label className="mt-[9px]">Enter email</label>
                <input  name='email'  className="border-[2px] dark:text-white py-[2.5px] outline-none px-[3px] border-sky-300 rounded-md" type='email' placeholder="Enter email..."/>
                <label className="mt-[9px]">Enter phone number</label>
                <input  name='phoneNumber'  className="border-[2px] dark:text-white py-[2.5px] outline-none px-[3px] border-sky-300 rounded-md" type='number' placeholder="Enter phonenumber..."/>
                <label className="mt-[9px]">Enter Project Information</label>
                <textarea  name='projectInfo'   className="border-[2px] dark:text-white py-[2.5px] outline-none px-[3px] border-sky-300 rounded-md" placeholder="Provide a description of the project..."/>
                <button disabled={isPending} className="bg-[#75b98e] text-white w-[30%] mx-auto py-[2.5px] rounded-md my-[20px] hover:bg-green-600" type="submit">
                    {
                        isPending ? "Sending.." : "Submit"
                    }
                </button>
                {
                    state && showMsg && (
                        <p role="status" aria-live="polite" className={`text-sm ${state.success ? 'text-emerald-400' : 'text-red-400'}`}>
                            {state.msg}
                        </p>
                    )
                }
            </form>
            
        </section>
    )
}

export default Contact;