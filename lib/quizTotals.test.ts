import {expect,it,vi} from "vitest";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import {validVotes,addVotes} from "./quizTotals";

const votes={age:[1],concerns:[0,2],goals:[1,4]};
it("counts each category separately without keeping answer combinations",()=>{
  expect(validVotes(votes)).toBe(true);
  const first=addVotes(undefined,votes);
  expect(addVotes(first,{age:[2],concerns:[3],goals:[1]})).toEqual({
    age:[0,1,1,0,0],concerns:[1,0,1,1],goals:[0,2,0,0,1,0,0,0]
  });
  expect(first.age[2]).toBe(0);
});
it("keeps historical goal counts separate from new growth and maintenance",()=>{
  const previous={...addVotes(undefined,votes),goals:[0,1,4,2,1,0]};
  const updated={...votes,goals:[5,6,1,0,4,7]};
  expect(validVotes(updated)).toBe(true);
  expect(validVotes({...votes,goals:[0,1,2,3,4,5,6]})).toBe(false);
  expect(addVotes(previous,updated).goals).toEqual([1,2,4,2,2,1,1,1]);
});
it("rejects identifiers, invalid and duplicate options",()=>{
  for(const v of [{email:"a@example.com"},{run:"abc"},{age:[]},{age:[5]},{concerns:[0,3]},{goals:[2,2]}])
    expect(validVotes({...votes,...v})).toBe(false);
});
it("sends only option indexes without referrer, cookies or attribution",()=>{
  const source=readFileSync("lib/quizFlow.js","utf8");
  const html=readFileSync("lib/quizTemplate.html","utf8");
  const fetch=vi.fn().mockResolvedValue({});
  runInNewContext(html.slice(html.indexOf("const STEPS ="),html.indexOf("function getActiveSteps"))+
    source.slice(source.indexOf("function countQuizAnswers"),source.indexOf("function renderContact"))+
    "const state={answers:{q2:STEPS[1].options[1].value,q8:[STEPS.find(s=>s.id==='q8').options[0].value],q1:[STEPS[0].options[4].value]}};countQuizAnswers()",
    {fetch,access:{},attempt:"private",adTags:{utm_source:"fb"}});
  const [url,init]=fetch.mock.calls[0];
  expect(url).toBe("/api/quiz-report/totals");
  expect(init).toMatchObject({credentials:"omit",referrerPolicy:"no-referrer"});
  expect(JSON.parse(init.body)).toEqual({age:[1],concerns:[0],goals:[4]});
});
