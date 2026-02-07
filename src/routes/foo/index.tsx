import { component$, useSignal } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";

import SignalSpan from "~/components/SignalSpan";

export default component$(() => {
  const someText = useSignal("");
  return (
    <div>
      <form preventdefault:submit>
        <div class="grid w-100 grid-cols-2 items-center justify-center gap-4">
          <SignalSpan value={someText} />
          <button type="submit">Submit</button>
        </div>
      </form>
      <Link class="col-span-2" href="/">
        <button>Back</button>
      </Link>
    </div>
  );
});
