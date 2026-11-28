// @vitest-environment jsdom
// Every aria-* attribute written on <ui-otp-input> moves to its input, which is
// what takes focus and is named, not only the naming ones.
import { beforeAll, expect, test } from "vitest"
import { defineOTPInputElements } from "../src/otp-input"

const wait = (ms = 10) => new Promise((resolve) => setTimeout(resolve, ms))

beforeAll(() => {
  defineOTPInputElements()
})

test("every aria-* attribute written on the host moves to its input", async () => {
  document.body.innerHTML = `<ui-otp-input aria-label="Code" aria-busy><ui-otp-input-group><ui-otp-input-slot></ui-otp-input-slot></ui-otp-input-group></ui-otp-input>`
  await wait()
  const host = document.querySelector("ui-otp-input")
  const input = host?.querySelector("input")
  expect(input?.getAttribute("aria-label")).toBe("Code")
  expect(input?.getAttribute("aria-busy")).toBe("")
  expect(host?.getAttribute("aria-busy")).toBeNull()
})
