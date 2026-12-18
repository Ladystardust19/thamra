import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

export type Profile = {name:string; details:null|{
  run:string; age?:number; ageBand?:string; hairAge:number; concerns:string[]; goals:string[];
  factors:{name:string;score:number}[]; consentAt:string
}};
export type Summary = Profile & {viewed:boolean|null; checkout:boolean; booked:boolean};
export const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

export function profileFrom(body:Record<string,unknown>):Profile|null {
  const name = typeof body.name === "string" ? body.name.trim().slice(0,100) : "";
  if (body.consent !== true) return {name,details:null};
  const p = body.profile as NonNullable<Profile["details"]>;
  const labels = (v:string[],max:number)=>Array.isArray(v)&&v.length>0&&v.length<=max&&
    v.every(t=>typeof t==="string"&&t.length>0&&t.length<=150);
  const base = p?.ageBand != null ? new Map([['18-25',22],['26-34',32],['35-44',40],['45-54',50],['55+',60]]).get(p.ageBand) : p?.age;
  if (!p || typeof p.run!=="string" || !uuid.test(p.run) ||
    base==null||!Number.isInteger(base)||base<18||base>120||
    !Number.isInteger(p.hairAge)||Math.abs(p.hairAge-base)>15||
    !labels(p.concerns,4)||!labels(p.goals,6)||!Array.isArray(p.factors)||p.factors.length!==6||
    !p.factors.every(f=>f&&labels([f.name],1)&&Number.isFinite(f.score)&&f.score>=0&&f.score<=100)) return null;
  return {name,details:{run:p.run,...(p.ageBand?{ageBand:p.ageBand}:{age:p.age}),hairAge:p.hairAge,concerns:p.concerns,goals:p.goals,
    factors:p.factors.map(({name,score})=>({name,score})),consentAt:new Date().toISOString()}};
}

function key(){
  const secret=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!secret) throw Error("Missing server key");
  return createHash("sha256").update("quiz-profile-v1:"+secret).digest();
}
export function sealProfile(id:string,profile:Profile){
  const iv=randomBytes(12), cipher=createCipheriv("aes-256-gcm",key(),iv);
  cipher.setAAD(Buffer.from(id));
  const data=Buffer.concat([cipher.update(JSON.stringify(profile)),cipher.final()]);
  return Buffer.concat([iv,cipher.getAuthTag(),data]).toString("base64url");
}
export function openProfile(id:string,raw:string):Profile {
  const b=Buffer.from(raw,"base64url");
  const d=createDecipheriv("aes-256-gcm",key(),b.subarray(0,12));
  d.setAAD(Buffer.from(id));
  d.setAuthTag(b.subarray(12,28));
  return JSON.parse(Buffer.concat([d.update(b.subarray(28)),d.final()]).toString());
}
