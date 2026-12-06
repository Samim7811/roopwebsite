import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export async function POST(request:Request){
 const body=await request.json().catch(()=>null);
 if(!body||typeof body.name!=="string"||!body.name.trim()||typeof body.email!=="string"||!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(body.email)) return NextResponse.json({error:"Please enter a valid name and email."},{status:400});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return NextResponse.json({error:"Lead storage is not configured yet. Add the Supabase environment variables."},{status:503});
 const supabase=createClient(url,key,{auth:{persistSession:false}});
 const {error}=await supabase.from("leads").insert({name:body.name.trim().slice(0,120),email:body.email.trim().slice(0,180),phone:String(body.phone??"").slice(0,40),zip_code:String(body.zip_code??"").slice(0,20),service:String(body.service??"").slice(0,80),roof_size:Number.isFinite(Number(body.roof_size))?Math.min(10000,Math.max(0,Number(body.roof_size))):null,message:String(body.message??"").slice(0,3000)});
 if(error)return NextResponse.json({error:"We could not save your request. Please try again."},{status:500});
 return NextResponse.json({ok:true});
}