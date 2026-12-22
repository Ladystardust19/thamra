import { describe, expect, it } from "vitest";
import { benefitsMetrics, validBenefitsTracking } from "./nanoVisits";

const time = Date.UTC(2026,11,21);
const flags = {headingSeen:false,contentSeen:false,clicked:false,opened:false};
const visit=(benefits:unknown, ended=true, age=0)=>({
  meta:{benefits,ended},created_at:new Date(time-age).toISOString()
});
describe("Nano product benefits tracking",()=>{
  it("distinguishes exits before the title, after only the title, and after the text",()=>{
    expect(benefitsMetrics([
      visit(flags),
      visit({...flags,headingSeen:true}),
      visit({...flags,contentSeen:true}),
      visit({...flags,headingSeen:true,contentSeen:true,clicked:true,opened:true}),
      visit({...flags,headingSeen:true},false,40000),
      visit({...flags,contentSeen:true},false),
      {meta:{ended:true},created_at:new Date(time).toISOString()},
    ],time)).toEqual({tracked:6,finished:5,headingSeen:5,contentSeen:3,clicked:1,opened:1,
      leftBefore:1,leftHeadingOnly:2,leftAfter:2,leftAfterClick:1});
  });
  it("does not classify old or malformed snapshots",()=>{
    expect(validBenefitsTracking(undefined)).toBe(false);
    expect(validBenefitsTracking({headingSeen:true})).toBe(false);
    expect(validBenefitsTracking({...flags,contentSeen:"false"})).toBe(false);
    expect(validBenefitsTracking(flags)).toBe(true);
  });
});
