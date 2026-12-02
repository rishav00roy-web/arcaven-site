/* Keeps hyphenated words such as "15-minute" or "lock-in" on one line, so
   a line never ends on "lock-" with "in" alone below it. */
export default function KeepHyphens({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\S+-\S+)/).map((part, i) =>
        i % 2 ? (
          <span className="nowrap" key={i}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
