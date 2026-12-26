import { FlagForLithuania } from "@/components/FlagForLithuania";
import { FlagForUnitedStates } from "@/components/FlagForUnitedStates";

const ITEMS_PER_GROUP = 6;

const NameBlock = (
  <div className="loop-item flex items-center">
    <span className="sm:text-[15rem] text-[100px] font-bold">David Katunin</span>
    <div className="flex flex-col sm:px-16 px-8 h-full gap-10">
      <FlagForLithuania className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16" />
      <FlagForUnitedStates className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16" />
    </div>
  </div>
);

function NameGroup({ group }: { group: number }) {
  return (
    <div className="flex shrink-0 whitespace-nowrap">
      {Array.from({ length: ITEMS_PER_GROUP }, (_, index) => (
        <div
          key={`${group}-${index}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          {NameBlock}
        </div>
      ))}
    </div>
  );
}

export default function NameLoop() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden pb-24 text-white font-[Impact]"
    >
      <div className="name-loop-track flex w-max whitespace-nowrap will-change-transform">
        <NameGroup group={0} />
        <NameGroup group={1} />
      </div>
    </div>
  );
}
