import { ChapterList } from "./ChapterList";
import { SubjectTabs } from "./SubjectTabs";

export function SubjectChapters({ base }: { base: "/chapters" | "/formulas" }) {
  return (
    <SubjectTabs
      panels={{
        maths: <ChapterList subject="maths" base={base} />,
        physics: <ChapterList subject="physics" base={base} />,
        chemistry: <ChapterList subject="chemistry" base={base} />,
      }}
    />
  );
}
