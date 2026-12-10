"use client";

import Image from "next/image";
import { asset, basePath } from "@/lib/asset";
import React from "react";

const Navbar: React.FC<{}> = () => {
  return (
    <div className="w-full h-[65px] bg-['#111'] fixed backdrop-blur-sm z-50 px-4 sm:px-10">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto px-[10px]">
        <a
          title="ibrahim logo"
          href={basePath}
          className="h-auto w-[90px] shrink-0 sm:w-auto flex flex-row items-center"
        >
          <Image
            src={asset("/Logo.svg")}
            alt="Ibrahim Memon - Developer"
            width={100}
            height={100}
            sizes="100vw"
            className="w-full h-auto"
          />
        </a>

        <div className="flex flex-row gap-3 sm:gap-5">
          {/* Back to the main site this demo is served under. */}
          <a
            href="https://ibii.dev"
            className="z-[1] rounded-xl border border-white/20 py-2 px-4 sm:px-5 text-white hover:bg-[#2E2E2E]"
          >
            ibii.dev
          </a>
          <div
            onClick={() => window.open("mailto:ibrahimmemon930@gmail.com")}
            className=" z-[1] bg-transparent  padding-10 cursor-pointer bg-black hover:bg-[#2E2E2E] rounded-xl  text-white  py-2 px-5"
          >
            Contact
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
