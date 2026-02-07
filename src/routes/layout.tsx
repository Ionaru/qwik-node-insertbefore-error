import { component$, Slot } from "@qwik.dev/core";
import { routeLoader$ } from "@qwik.dev/router";

import Footer from "~/components/PageFooter";

export const useId = routeLoader$(async () => {
  return { id: crypto.randomUUID() };
});

export default component$(() => {
  const idValue = useId().value;
  const id = idValue?.id;
  return (
    <>
      {id}
      <Slot />
      <Footer />
    </>
  );
});
