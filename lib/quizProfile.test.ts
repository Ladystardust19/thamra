import {expect,it,vi,afterEach} from "vitest";
import {openProfile,sealProfile,profileFrom} from "./quizProfile";
const profile={run:"12345678-1234-4123-8901-123456789012",age:32,hairAge:38,
  concerns:["ცვენა"],goals:["სწრაფი ზრდა"],factors:Array.from({length:6},()=>({name:"ძილი",score:50}))};
afterEach(()=>vi.unstubAllEnvs());
it("discards private fields without explicit consent",()=>{
  expect(profileFrom({profile,consent:"true"})).toEqual({name:"",details:null});
  expect(profileFrom({profile,name:" ნინო "})).toEqual({name:"ნინო",details:null});
});
it("validates consented data and authenticates the contact binding",()=>{
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","unit-test-only");
  const p=profileFrom({name:"ნინო",profile,consent:true})!;
  expect(p.details).toMatchObject(profile);
  const token=sealProfile("lead",p);
  expect(openProfile("lead",token)).toEqual(p);
  expect(()=>openProfile("another",token)).toThrow();
  expect(profileFrom({profile:{...profile,age:17},consent:true})).toBeNull();
});

it("stores the chosen age bracket without a guessed exact age",()=>{
  for(const [ageBand,hairAge] of [["18-25",22],["26-34",32],["35-44",40],["45-54",50],["55+",60]]){
    const p=profileFrom({consent:true,profile:{...profile,ageBand,hairAge}});
    expect(p?.details?.ageBand).toBe(ageBand);
    expect(p?.details).not.toHaveProperty("age");
  }
  expect(profileFrom({consent:true,profile:{...profile,ageBand:"invalid"}})).toBeNull();
});
