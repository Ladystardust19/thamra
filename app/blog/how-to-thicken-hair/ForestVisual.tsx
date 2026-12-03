export default function ForestVisual() {
  return (
    <figure className="!my-12 grid gap-4 sm:grid-cols-2" aria-label="ტყის პრინციპი">
      {[false, true].map((active) => (
        <div key={String(active)} className="overflow-hidden rounded-2xl border border-gold/25 bg-paper">
          <div aria-hidden="true" className="relative h-60 overflow-hidden bg-gradient-to-b from-paper to-cream">
            <div className={"absolute inset-x-0 bottom-0 h-24 border-t " + (active ? "border-[#b88b77] bg-[#e1bfa9]" : "border-[#b8a48f] bg-[#d5c8b5]")} />
            {[0, 1, 2].map((hair) => (
              <div key={hair} className="absolute bottom-7 h-16 rounded-b-full border border-[#af8069] bg-[#f6e8da]" style={{left:(18+hair*27)+"%",width:active?34:22}}>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-oxblood" style={{width:active?6:2,height:active?150:110}} />
                <span className="absolute bottom-2 left-1/2 h-4 w-3 -translate-x-1/2 rounded-full bg-oxblood/70" />
              </div>
            ))}
            <div className={"absolute inset-x-5 bottom-4 border-t " + (active ? "border-oxblood/60" : "border-oxblood/20")} />
          </div>
          <p className="p-5 text-base leading-relaxed text-read">{active ? "დატენიანებული, კოლაგენით სავსე ნიადაგი, გააქტიურებული ბოლქვი და მსხვილი ღერები" : "მშრალი ნიადაგი, შევიწროებული ფოლიკული და თხელი ღერები"}</p>
        </div>
      ))}
    </figure>
  );
}
