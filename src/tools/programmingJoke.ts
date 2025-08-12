
import { z } from 'zod'
import type { ToolFn } from '../../types'
import fetch from 'node-fetch'

export const programmingJokeToolDefinition = {
  name: 'programming_joke',
  parameters: z.object({}),
}

type Args = z.infer<typeof programmingJokeToolDefinition.parameters>

export const programmingJoke = async ({ language }: { language?: string }) => {
  const url = new URL("https://v2.jokeapi.dev/joke/Programming");
  url.searchParams.set("type", "single");
  if (language) url.searchParams.set("contains", language);

  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',

    },
  })

  const jokeobj = await res.json()
  return jokeobj.joke || jokeobj.setup + '. ' + jokeobj.delivery
}
