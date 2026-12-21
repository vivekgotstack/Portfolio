import { sourceMark } from "@/lib/portfolio";
import { OpHead, OpSmile } from "./op-art";

export function BrandMark() {
  return (
    <span className="wordmark" aria-hidden="true">
      <svg data-source={sourceMark} className="ink" viewBox="222 38 198 225" strokeWidth="6">
        <OpHead />
        <OpSmile />
      </svg>
      vivek<span>.</span>
    </span>
  );
}
