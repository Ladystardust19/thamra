// One shared counter row. No individual responses, run IDs or contact keys.
export const totalsId = "626e2c8f-c011-4898-b6ee-010fa86464c4";
export const categories = {
  age: ["18–25","26–34","35–44","45–54","55+"],
  concerns: ["თმის ცვენა","გათხელება და მოცულობის დაკარგვა","სიმშრალე და მტვრევა","სისქის შენარჩუნება"],
  goals: ["სწრაფი ზრდა","სქელი და მოცულობითი თმა","გრძელი და ძლიერი","ბზინვარე და ელასტიკური","თმის ელასტიურობისა და ბზინვარების დაბრუნება","ცვენის შეჩერება","ახალი თმის ზრდა","თმის არსებული მდგომარეობის შენარჩუნება"]
};
export const fields = ["age","concerns","goals"] as const;
export type Counts = Record<typeof fields[number],number[]>;
export type Totals = {total:number; counts:Counts};

export function validVotes(input:unknown):input is Counts {
  if(!input || typeof input!=="object" || Object.keys(input).length!==3)return false;
  return fields.every(k=>{
    const a=(input as Counts)[k];
    return Array.isArray(a)&&a.length>0&&a.length<=categories[k].length&&
      (k!=="age"||a.length===1)&&(k!=="concerns"||!a.includes(3)||a.length===1)&&
      (k!=="goals"||a.length<=6)&&new Set(a).size===a.length&&a.every(n=>Number.isInteger(n)&&n>=0&&n<categories[k].length);
  });
}

export function addVotes(previous:Counts|undefined,votes:Counts):Counts {
  const counts={} as Counts;
  for(const k of fields){
    counts[k]=categories[k].map((_,i)=>(previous?.[k][i]??0)+Number(votes[k].includes(i)));
  }
  return counts;
}
