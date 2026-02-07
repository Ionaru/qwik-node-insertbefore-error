import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";

export default component$(() => {
  return (
    <div>
      <Link href="/foo/">
        <button>Navigate</button>
      </Link>
    </div>
  );
});
