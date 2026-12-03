import { TimerIcon, WavesIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
export default function HairCountVisual(){
return <figure className="!my-12 overflow-hidden rounded-2xl border border-gold/30 bg-paper">
<div className="flex items-center gap-4 border-b border-gold/20 px-6 py-5"><TimerIcon aria-hidden="true" weight="duotone" size={40} className="text-oxblood" /><p className="font-display text-2xl text-oxblood">60-წამიანი შემოწმება</p></div>
<div className="grid sm:grid-cols-2">
{[{count:"10–15",label:"ბუნებრივი განახლება",Icon:WavesIcon},{count:"30+",label:"საჭიროებს ყურადღებას",Icon:MagnifyingGlassIcon}].map(({count,label,Icon})=><div key={count} className="border-b border-gold/20 p-7 last:border-0 sm:border-b-0 sm:border-r"><Icon aria-hidden="true" weight="duotone" size={52} className="mb-6 text-gold-ink" /><p className="font-display text-5xl text-oxblood">{count}</p><p className="mt-4 text-base leading-relaxed">{label}</p></div>)}
</div></figure>;
}