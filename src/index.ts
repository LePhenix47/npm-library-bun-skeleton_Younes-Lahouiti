export type Greeting = "hello" | "bye";

/** Example export, replace with the library's API. */
export function greet(greeting: Greeting, name: string): string {
  return `${greeting}, ${name}`;
}
