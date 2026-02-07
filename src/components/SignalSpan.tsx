import { component$, Signal } from "@qwik.dev/core";

export default component$<{
  value: Signal<string>;
}>(({ value }) => (
  <span>{value.value}</span>
));
