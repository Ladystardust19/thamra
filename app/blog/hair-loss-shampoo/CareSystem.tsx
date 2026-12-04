import { DropIcon, ShieldCheckIcon, CirclesThreePlusIcon } from "@phosphor-icons/react/ssr";
const steps=[
{Icon:DropIcon,title:"თავის კანის ბალანსი",detail:"პრებიოტიკები და ცერამიდები"},
{Icon:ShieldCheckIcon,title:"ღერის დაცვა მტვრევისგან",detail:"ბიომიმეტური ლიპიდები"},
{Icon:CirclesThreePlusIcon,title:"ბოლქვის კვება შიგნიდან",detail:"ნანოკოლაგენი"}
];
export default function CareSystem(){
return <figure className="!my-12 overflow-hidden rounded-2xl border border-gold/30 bg-paper"><ol className="grid sm:grid-cols-3">{steps.map(({Icon,title,detail})=><li key={title} className="border-b border-gold/20 p-6 last:border-0 sm:border-b-0 sm:border-r"><div aria-hidden="true" className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-gold/25 bg-cream"><Icon weight="duotone" size={52} className="text-oxblood" /></div><p className="font-display text-xl leading-snug text-oxblood">{title}</p><p className="mt-3 text-sm leading-relaxed text-read">{detail}</p></li>)}</ol></figure>;
}