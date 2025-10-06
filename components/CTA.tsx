import Image from "next/image";
import Link from "next/link";
import React from "react";

const CTA = () => {
  return (
    <section className="p-5 rounded-2xl flex flex-col justify-between items-center gap-4 text-center bg-black text-white">
      <div className="bg-yellow-500 text-black px-4 py-0.5 rounded-3xl text-center text-sm font-semibold">
        Start learning your way.
      </div>
      <h2 className="text-2xl font-bold">
        Build and Personlize Learning Companion
      </h2>
      <p>
        Pick a name, subject, voice, & Personality - and start learning through
        voice conversations that feel standard and fun.
      </p>
      <Image src="" alt="plus" width={12} height={12} className="text-white" />
      <Link href="/companions/new" className="bg-white px-5 py-1 rounded-xl text-center text-sm font-semibold text-black cursor-pointer"><p>+ Build a New Companion</p></Link>
    </section>
  );
};

export default CTA;
