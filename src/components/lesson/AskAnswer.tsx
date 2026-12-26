import { Fragment } from "react";

const Arrow = () => <div className="grid gap-1" aria-hidden="true"><span>→</span><span>→</span></div>;

/** Questions side by side, each with its answer right under it, all in one size and colour. arrows: the columns follow one another. */
export const AskAnswer = ({ pairs, arrows = false }: { pairs: [question: string, answer: string][]; arrows?: boolean }) => (
  <dl className={`flex justify-center gap-y-4 rounded-3xl bg-panel px-2 py-6 text-center font-display text-lg font-medium text-royal sm:text-3xl ${arrows ? "gap-x-1 max-[359px]:text-sm sm:gap-x-5" : "flex-wrap gap-x-4 sm:gap-x-10"}`}>
    {pairs.map(([question, answer], i) => (
      <Fragment key={question}>
        {arrows && i > 0 && <Arrow />}
        <div className="grid gap-1">
          <dt>{question}</dt>
          <dd>{answer}</dd>
        </div>
      </Fragment>
    ))}
  </dl>
);
