import { describe, expect, it } from "vitest";
import { recommendationCohort, recommendationMetrics } from "./quizRecommendation";

const a="f1d677ce-3117-4c1c-9c46-9d06e50ac150";
const b="e5edce52-de94-43ee-98ac-d2630d191843";
const old="09fca0dc-3342-4c04-9b12-4f7abe6fd740";
const event=(id:string,profile:string,screen:string,day:number)=>({
  screen,created_at:new Date(Date.UTC(2026,11,day)).toISOString(),meta:{recommendationId:id,profile},
});

describe("quiz product cohorts",()=>{
  it("deduplicates repeated views and orders, counts actual arrivals and paid customers by first-view date",()=>{
    const cohort=recommendationCohort([
      event(a,"shedding","product_view",20),
      event(a,"shedding","product_view",20),
      event(a,"shedding","product_click",20),
      event(a,"shedding","product_landing",21),
      event(b,"prevention","product_view",20),
      event(old,"thinning","product_view",19),
      event(old,"thinning","product_landing",20),
      {screen:"product_view",created_at:new Date(Date.UTC(2026,11,20)).toISOString(),meta:null},
    ],Date.UTC(2026,11,20),Date.UTC(2026,11,21)-1);
    const rows=recommendationMetrics(cohort,[
      {id:"ord1",recommendationId:a,amount:97},
      {id:"ord1",recommendationId:a,amount:97},
      {id:"ord2",recommendationId:a,amount:258},
      {id:"outside",recommendationId:old,amount:97},
    ]);
    expect(rows).toHaveLength(6);
    expect(rows.find(row=>row.profile==="shedding")).toMatchObject({viewed:1,landed:1,purchased:1,orders:2,revenue:355});
    expect(rows.find(row=>row.profile==="prevention")).toMatchObject({viewed:1,landed:0,purchased:0,orders:0,revenue:0});
    expect(rows.find(row=>row.profile==="thinning")).toMatchObject({viewed:0,landed:0,purchased:0});
  });
  it("counts a confirmed purchase even when the final browser arrival event was lost",()=>{
    const cohort=recommendationCohort([event(a,"shedding","product_click",20)],0,Date.UTC(2026,11,21));
    expect(recommendationMetrics(cohort,[{id:"ord1",recommendationId:a,amount:97}])[0])
      .toMatchObject({viewed:1,landed:1,purchased:1,orders:1,revenue:97});
  });
});
