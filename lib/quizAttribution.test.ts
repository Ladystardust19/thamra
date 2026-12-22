import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { it, expect, vi } from "vitest";

it.each(["thinning","hair_age","vitamins","three_signs"])("links %s to the saved contact and checkout",async utm_content=>{
  const tags = {utm_source:"fb",utm_campaign:"Quiz 1",utm_content,ad_id:"123456789123456789"};
  const search = "?" + new URLSearchParams({...tags,ignored:"other"});
  const fbq = vi.fn();
  const fetch = vi.fn().mockResolvedValueOnce({ok:false,status:503})
    .mockResolvedValueOnce({ok:true,json:async()=>({saved:true})})
    .mockResolvedValueOnce({ok:false,status:400});
  const form = {onsubmit:vi.fn(),querySelector:(s:string)=>({value:s==="#quiz-email"?"a@example.org":""})};
  const context = {parent:{location:{search},fbq},window:{},URLSearchParams,fetch,
    crypto:{randomUUID:()=>"test-id"},startAnalyzing:vi.fn(),STEPS:[],
    root:{querySelector:()=>form},document:{getElementById:()=>({value:"555000000",reportValidity:()=>true,dataset:{slot:"test"}})}};
  const source=readFileSync("lib/quizFlow.js","utf8").replace("/* ACCESS */ null","{}");
  runInNewContext(source+"\nrenderContact(root)",context);
  const submit=()=>form.onsubmit({preventDefault(){}});
  await submit();
  expect(fbq).not.toHaveBeenCalled();
  await Promise.all([submit(),submit()]);
  await submit();
  expect(fbq).toHaveBeenCalledTimes(1);
  expect(fbq).toHaveBeenCalledWith("track","Lead",{},{eventID:"lead-test-id"});
  await runInNewContext("startPayment({})",context);
  expect(JSON.parse(fetch.mock.calls[1][1].body)).toEqual({id:"test-id",attribution:tags,email:"a@example.org",phone:""});
  expect(JSON.parse(fetch.mock.calls[2][1].body)).toMatchObject({sessionId:"test-id",attribution:tags});
  expect(JSON.parse(fetch.mock.calls[2][1].body).attribution).toEqual(tags);
});

it("registers once after a saved contact reaches results, never on the last answer or payment return",()=>{
  const html = readFileSync("lib/quizTemplate.html","utf8");
  const next = html.slice(html.indexOf("function goNext()"),html.indexOf("function selectSingle("));
  const analyze = html.slice(html.indexOf("function startAnalyzing()"),html.indexOf("function markAnalyzeStepDone("));
  const state = { screen:"quiz", stepIndex:0, unlockedPaid:false };
  const actions:string[]=[];
  const context = {state, access:{answers:null as number[][]|null}, recordStage:vi.fn(), quizCompleted:false, contactSaved:false,
    getActiveSteps:()=>[{}], window:{scrollTo:vi.fn()}, document:{getElementById:()=>null},
    setTimeout:(fn:()=>void)=>fn(), markAnalyzeStepDone:vi.fn(), animateResultVisuals:vi.fn(),
    render:()=>actions.push(state.screen),quizPixel:(event:string)=>actions.push(event)};
  const run=()=>runInNewContext(next+analyze+"\ngoNext()",context);
  run();
  expect(actions).toEqual(["contact"]);
  state.screen="quiz";
  context.contactSaved=true;
  run();
  expect(actions.slice(-2)).toEqual(["results","CompleteRegistration"]);
  state.screen="quiz";
  run();
  context.quizCompleted=false;
  state.screen="quiz";
  context.access.answers=[[1]];
  run();
  expect(actions.filter(x=>x==="CompleteRegistration")).toHaveLength(1);
});

it("keeps email required and phone optional without submitting a profile",()=>{
  const flow=readFileSync("lib/quizFlow.js","utf8");
  const form=flow.slice(flow.indexOf("function renderContact"),flow.indexOf("function ageGroup"));
  expect(form.match(/<input /g)).toHaveLength(2);
  expect(form).toMatch(/id="quiz-phone" type="tel"[^>]*>/);
  expect(form.match(/<input[^>]*id="quiz-phone"[^>]*>/)?.[0]).not.toContain("required");
  expect(form).toContain('id="quiz-email"');
  expect(form).toContain('href="/privacy"');
  expect(form).not.toMatch(/quiz-consent|contactProfile|consent:true/);
});

it("gives each quiz conversion a stable per-attempt identifier and emits it once",()=>{
  const fbq=vi.fn();
  const context={parent:{location:{search:""},fbq},window:{},URLSearchParams,
    crypto:{randomUUID:()=>"attempt-123"},sessionStorage:{removeItem:vi.fn()}};
  const source=readFileSync("lib/quizFlow.js","utf8").replace("/* ACCESS */ null","{}");
  runInNewContext(source+`\nbeginProgress(); contactId='contact-123';
    for (const event of ['QuizStart','Lead','CompleteRegistration','QuizProductViewed','QuizProductClicked']) {
      quizPixel(event); quizPixel(event);
    }`,context);
  expect(fbq.mock.calls).toEqual([
    ['trackCustom','QuizStart',{}, {eventID:'QuizStart-attempt-123'}],
    ['track','Lead',{}, {eventID:'lead-contact-123'}],
    ['track','CompleteRegistration',{}, {eventID:'registration-contact-123'}],
    ['trackCustom','QuizProductViewed',{}, {eventID:'QuizProductViewed-attempt-123'}],
    ['trackCustom','QuizProductClicked',{}, {eventID:'QuizProductClicked-attempt-123'}],
  ]);
});