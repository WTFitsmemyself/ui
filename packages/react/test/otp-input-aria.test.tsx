// @vitest-environment jsdom
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, expect, test } from "vitest"
import { OTPInput, OTPInputGroup, OTPInputSlot } from "../src/otp-input"

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

afterEach(() => document.body.replaceChildren())

test("every aria-* prop goes to the input, not the root", async () => {
  const root = document.body.appendChild(document.createElement("div"))
  const app = createRoot(root)
  await act(async () =>
    app.render(
      <OTPInput aria-label="Code" aria-busy aria-required maxLength={4}>
        <OTPInputGroup>
          <OTPInputSlot index={0} />
        </OTPInputGroup>
      </OTPInput>
    )
  )
  const input = document.querySelector("input")
  const wrapper = document.querySelector('[data-slot="otp-input"]')
  // The naming prop and the other aria-* props all land on the control.
  expect(input?.getAttribute("aria-label")).toBe("Code")
  expect(input?.getAttribute("aria-busy")).toBe("true")
  expect(input?.getAttribute("aria-required")).toBe("true")
  // The root keeps none of them.
  expect(wrapper?.getAttribute("aria-busy")).toBeNull()
  expect(wrapper?.getAttribute("aria-required")).toBeNull()
  await act(async () => app.unmount())
})
