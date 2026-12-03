import { TreeIcon, DropIcon, FlowArrowIcon, CirclesThreePlusIcon, ArrowRightIcon } from "@phosphor-icons/react/ssr";

const scenes = [
  {
    active: false,
    text: "მშრალი ნიადაგი, შევიწროებული ფოლიკული და თხელი ღერები",
  },
  {
    active: true,
    text: "დატენიანებული, კოლაგენით სავსე ნიადაგი, გააქტიურებული ბოლქვი და მსხვილი ღერები",
  },
];

export default function ForestVisual() {
  return (
    <figure className="!my-14 overflow-hidden rounded-[24px] border border-gold/30 bg-paper" aria-label="ტყის პრინციპი">
      <div className="grid sm:grid-cols-2">
        {scenes.map(({ active, text }) => (
          <div key={text} className={"relative min-w-0 p-6 sm:p-7 " + (active ? "bg-[#ece8df]" : "border-b border-gold/20 sm:border-b-0 sm:border-r")}>
            <div aria-hidden="true" className="relative mb-7 h-72 overflow-hidden">
              <div className={"absolute left-1/2 top-6 h-48 w-48 -translate-x-1/2 rounded-full " + (active ? "bg-[#d8d9c8]/70" : "bg-[#e9e0d5]/70")} />
              <div className="absolute inset-x-0 bottom-[74px] flex items-end justify-center gap-1">
                {[0, 1, 2].map((tree) => (
                  <TreeIcon
                    key={tree}
                    weight={active ? "duotone" : "thin"}
                    className={active ? "text-[#56634c]" : "text-[#ad9b86]"}
                    style={{ width: tree === 1 ? 112 : 82, height: tree === 1 ? 144 : 110 }}
                  />
                ))}
              </div>
              <div className={"absolute inset-x-3 bottom-0 h-20 rounded-b-[50%] border-t " + (active ? "border-[#9a7a63] bg-[#d9bfa7]/50" : "border-[#bcaa95] bg-[#ded2c3]/60")} />
              <div className="absolute inset-x-4 bottom-3 flex justify-around">
                {[DropIcon, FlowArrowIcon, CirclesThreePlusIcon].map((Icon, index) => (
                  <span key={index} className={"flex h-12 w-12 items-center justify-center rounded-full border " + (active ? "border-gold/40 bg-paper text-oxblood shadow-sm" : "border-[#c4b6a4]/40 text-[#b3a492]")}>
                    <Icon weight={active ? "duotone" : "thin"} size={27} />
                  </span>
                ))}
              </div>
              {active && <ArrowRightIcon weight="light" className="absolute left-0 top-28 hidden h-7 w-7 text-gold-ink sm:block" />}
            </div>
            <p className="text-base leading-[1.85] text-read">{text}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
