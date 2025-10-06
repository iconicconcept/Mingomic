import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  FlaskConical,
  Calculator,
  Book,
  Code2,
  Landmark,
  Coins,
  Clock,
} from "lucide-react";
import { subjectColors } from "@/util/data";

interface CompanionsLists {
  title: string;
  companions?: Companion[];
  classNames?: string;
}

const subjectIcons: Record<string, React.ReactNode> = {
  Science: <FlaskConical size={24} />,
  Math: <Calculator size={24} />,
  "English Literature": <Book size={24} />,
  Code: <Code2 size={24} />,
  History: <Landmark size={24} />,
  Economics: <Coins size={24} />,
};

const CompanionList = ({ title, companions, classNames }: CompanionsLists) => {
  return (
    <article
      className={cn(
        "p-5 rounded-2xl flex flex-col justify-between border border-black",
        classNames
      )}
    >
      <h2 className="font-bold text-2xl">Recent Sessions</h2>

      <Table>
        <TableCaption>A list of your recent sessions.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="text-lg w-2/3">Lessons</TableHead>
            <TableHead className="text-lg">Subject</TableHead>
            <TableHead className="text-lg text-right">Duration</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companions?.map((companion) => (
            <TableRow key={companion.id}>
              {/* first table cell */}
              <TableCell>
                <Link
                  href={`/companions/${companion.id}`}
                  className="font-medium"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="size-[70px] flex items-center justify-center rounded-lg max-md:hidden"
                      style={{
                        backgroundColor: subjectColors[companion.subject],
                      }}
                    >
                      {subjectIcons[companion.subject]}
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="font-bold text-xl">{companion.name}</p>
                      <p className="text-sm">{companion.topic}</p>
                    </div>
                  </div>
                </Link>
              </TableCell>

              {/* second table cell */}
              <TableCell>
                <div className="w-fit subject-badge font-medium hidden md:flex px-3 bg-black rounded-2xl text-white">{companion.subject}</div>
                <div
                  className="flex items-center justify-center rounded-lg w-fit p-2 md:hidden"
                  style={{ backgroundColor: subjectColors[companion.subject] }}
                >
                  {subjectIcons[companion.subject]}
                </div>
              </TableCell>

              {/* third table cell */}
              <TableCell>
                <div className="flex items-center gap-2 w-full">
                  <p className="text-xl">{companion.duration} {''} <span className="max-md:hidden">mins</span></p>
                  <Clock size={15} className="mt-1 md:hidden"/>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </article>
  );
};

export default CompanionList;
