import { useFormContext } from "react-hook-form";
import { ChevronLeftIcon } from "@heroicons/react/20/solid";

import { useMultiStep } from "@/multi-step";
import { cn } from "@/utils/utils";

export default function BackButton() {
  const { getValues } = useFormContext();
  const { onBack } = useMultiStep();
  return (
    <button
      type="button"
      onClick={() => onBack(getValues())}
      className={cn(
        "block rounded-full border border-gray-300 bg-gray-100 px-6 py-2 hover:bg-gray-200",
        "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white",
        "disabled:bg-gray-100 disabled:opacity-60",
      )}
    >
      <ChevronLeftIcon className="pointer-events-none size-5 fill-gray-700" />
    </button>
  );
}
