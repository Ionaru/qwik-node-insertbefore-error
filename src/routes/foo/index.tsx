import { component$, useSignal } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";

import SignalSpan from "~/components/SignalSpan";

export default component$(() => {
  const someText = useSignal("");
  return (
    <div>
      <form>
        <div>
          <SignalSpan value={someText} />
          <button type="submit">Submit</button>
        </div>
      </form>
      <Link href="/"><button>Back</button></Link>
    </div>
  );
});
