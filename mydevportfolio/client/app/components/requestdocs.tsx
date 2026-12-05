"use client"

import { useActionState } from "react";
import { requestdocs } from "../lib/action";
import { useState , useEffect} from "react";
export default function RequestDocForm() {
    const [state, formAction, isPending ] = useActionState(requestdocs, null);
    const [showMsg, setShowMsg] = useState(false);

    useEffect(() => {
        if (!state) return;
        setShowMsg(true);
        const t = setTimeout(() => setShowMsg(false), 5000);
        return () => clearTimeout(t); // clears on unmount AND on new submit
    }, [state]);

    return (
        
        <div className='flex flex-row justify-center w-full '>
            <form action={formAction} className="flex flex-col gap-4 w-[500px] max-w-full p-6 rounded-xl bg-neutral-900 border border-white/10 shadow-lg shadow-black/40 [color-scheme:dark]">
                <h2 className="text-lg font-medium text-white">Request Resume / CV</h2>
                <input name="email" type="email" required placeholder="enter email to request resume/cv" className="px-3 py-2 rounded-md bg-black/40 border border-white/10 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500/60"/>

                <select multiple name="docs" required className="px-2 py-2 rounded-md bg-black/40 border border-white/10 text-white min-h-[90px] focus:outline-none focus:ring-2 focus:ring-blue-500/60">
                    <option value="resume">resume</option>
                    <option value="cv">cv</option>
                </select>

                <button type="submit" disabled={isPending} className="py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                    {isPending ? 'Sending…' : 'Submit'}
                </button>

                {state && showMsg && (
                    <p role="status" aria-live="polite" className={`text-sm ${state.success ? 'text-emerald-400' : 'text-red-400'}`}>
                        {state.msg}
                    </p>
                )}
            </form>
        </div>
    )
}