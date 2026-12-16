import { Fragment } from "react";

/** Renders multi-line copy from Sanity preserving the approved line breaks. */
export function CopyLines({ text }: { text: string }) {
  return (
    <>
      {text.split(/\r?\n/).map((line, index) =>
        index === 0 ? line : (
          <Fragment key={index}>
            <br />
            {line}
          </Fragment>
        ),
      )}
    </>
  );
}
