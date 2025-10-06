import { Bookmark, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CompanionCardProps {
  id: string;
  name: string;
  topic: string;
  subject: string;
  duration: number;
  color: string;
}

const CompanionCard = ({
  id,
  name,
  topic,
  subject,
  color,
  duration,
}: CompanionCardProps) => {
  return (
    <article
      className="p-5 rounded-2xl flex flex-col justify-between h-60 border border-black"
      style={{ backgroundColor: color }}
    >
      <div className="flex justify-between items-center gap-4">
        <div className="bg-white text-[12px] px-3 rounded-2xl text-black">{subject}</div>
        <button className="cursor-pointer bg-black text-white p-0.5 rounded-2xl">
          <Bookmark size={15} className="cursor-pointer" />
        </button>
      </div>

      <div>
        <h2 className="text-2xl font-bold">{name}</h2>
        <p className="text-sm">{topic}</p>
      </div>

      <div className="flex items-center gap-2">
        <Clock size={12} />
        <p className="text-sm">{duration} minutes</p>
      </div>

      <Link
        href={`/companions/${id}`}
        className="w-full cursor-pointer bg-black mt-5 text-white py-1 rounded-xl"
      >
        <button className="btn-primary w-full justify-center cursor-pointer">
          Launch Lesson
        </button>
      </Link>
    </article>
  );
};

export default CompanionCard;
