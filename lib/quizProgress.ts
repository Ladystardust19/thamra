export const stages: Record<string,string> = {
  "q8": "თმის ცვლილებები",
  "q9": "ცვლილების ზონა",
  "q10": "თავის კანი",
  "q11": "ღებვა და თერმული ხელსაწყოები",
  "interstitial2": "თმის სისქე",
  "q2": "ასაკი",
  "q3": "ცხოვრების ეტაპი",
  "q3b": "დამატებითი კითხვა",
  "q4": "სტრესი",
  "q5": "ძილი",
  "q6": "ენერგია",
  "q7": "კვება",
  "interstitial1": "ორგანიზმის რესურსები",
  "methods": "ნაცადი საშუალებები",
  "q12": "მცდელობების შედეგი",
  "q1": "სასურველი შედეგი",
  "contact": "ელ.ფოსტის შეყვანა",
  "saved": "კონტაქტი შენახულია",
  "results": "შედეგი გაიხსნა",
  "consult": "კონსულტაცია ნახა",
  "checkout":"გადახდა დაიწყო",
  "product_view":"პროდუქტის რეკომენდაცია ნახა",
  "product_click":"პროდუქტის ბმულს დააჭირა",
  "product_landing":"პროდუქტის გვერდზე გადავიდა"
};

type Visit = {session_id:string; screen:string|null; created_at:string; question_index:number|null};
export function progress(events: Visit[], now = Date.now()) {
  const sessions = new Map<string,{seen:Set<string>;last:string;seq:number;time:number}>();
  for (const e of events) {
    if (!e.screen || !Object.hasOwn(stages,e.screen)) continue;
    const s = sessions.get(e.session_id) ?? {seen:new Set<string>(),last:'',seq:0,time:0};
    s.seen.add(e.screen);
    if ((e.question_index ?? 0) > s.seq) {
      s.seq = e.question_index!;
      s.last = e.screen;
    }
    s.time = Math.max(s.time, Date.parse(e.created_at));
    sessions.set(e.session_id,s);
  }
  const counts = Object.keys(stages).map(id=>({id, reached:0, stopped:0}));
  for (const s of Array.from(sessions.values())) {
    for (const row of counts) {
      if (s.seen.has(row.id)) row.reached++;
      if (row.id === s.last && !s.seen.has('checkout') && !s.seen.has('results') && !s.seen.has('consult') &&
          now - s.time >= 30 * 60_000) row.stopped++;
    }
  }
  return counts;
}
