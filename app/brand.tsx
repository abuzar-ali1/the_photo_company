import Image from "next/image";
import { useId } from "react";

export function Brand({ priority = false }: { priority?: boolean }) {
  const id = useId();

  // Use the supplied logo's luminance as opacity so it sits on the portrait without a black box.
  return (
    <span className="brand">
      <svg width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={id} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 1
                                                 0 0 0 0 1
                                                 0 0 0 0 1
                                                 .22 .76 .08 0 -.04" />
          </filter>
        </defs>
      </svg>
      <Image src="/brand/photo-company-reverse.jpg" alt="The Photo Company"
        width={4000} height={4000} sizes="340px" preload={priority}
        style={{filter: "url(#" + id + ")"}} />
    </span>
  );
}
