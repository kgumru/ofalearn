/** Questions side by side, each with its answer right under it, all in one size and colour */
export const AskAnswer = ({ pairs }: { pairs: [question: string, answer: string][] }) => (
  <dl className="flex flex-wrap justify-center gap-4 rounded-3xl bg-panel px-2 py-6 text-center font-display text-lg font-medium text-royal sm:gap-x-10 sm:text-3xl">
    {pairs.map(([question, answer]) => (
      <div key={question} className="grid gap-1">
        <dt>{question}</dt>
        <dd>{answer}</dd>
      </div>
    ))}
  </dl>
);
