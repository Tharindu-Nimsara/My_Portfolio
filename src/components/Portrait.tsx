import Image from "next/image";
import portrait from "../../public/images/tharindu.webp";

export function Portrait() {
  return (
    <div className="portrait relative mx-auto aspect-[4/5] w-full max-w-[18rem] overflow-hidden sm:max-w-[23rem]">
      <Image
        src={portrait}
        alt="Tharindu Nimsara Waidyathilake wearing a dark suit and tie"
        sizes="(min-width: 640px) 450px, 352px"
        preload
        className="absolute bottom-0 left-1/2 w-[122%] max-w-none -translate-x-1/2"
      />
    </div>
  );
}
