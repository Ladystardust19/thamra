import {expect,it} from 'vitest';
import {progress} from './quizProgress';

it('counts attempts once, uses navigation order and ignores skipped stages',()=>{
  const run = (session_id:string, screens:string[], time=0)=>screens.map((screen,i)=>({
    session_id,screen,question_index:i+1,created_at:new Date(time).toISOString()
  }));
  const now = 1800000;
  const rows = progress([
    ...run('back',['q2','q3','q4','q3']).reverse(),
    ...run('active',['q2','q3'],now),
    ...run('done',['q2','q3','contact','saved','results','consult','q1']),
    ...run('phone',['q2','contact'])
  ],now);
  const row=(id:string)=>rows.find(r=>r.id===id);
  expect(row('q3')).toMatchObject({reached:3,stopped:1});
  expect(row('q3b')?.stopped).toBe(0);
  expect(row('q4')?.stopped).toBe(0);
  expect(row('contact')).toMatchObject({reached:2,stopped:1});
  expect(row('consult')?.reached).toBe(1);
  expect(row('q1')?.stopped).toBe(0);
});
