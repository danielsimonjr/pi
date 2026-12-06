import { describe, expect, it } from "vitest";
import { opencodeGoProvider } from "../src/providers/opencode-go.ts";
import { normalizeContext } from "../src/utils/transcript.ts";

const context = normalizeContext({ messages: [{ role: "user", content: "hi", timestamp: 0 }] });

describe("OpenCode Go provider", () => {
	// The model catalog is generated from live data. A model of an API that the provider has no
	// implementation for broke the build and would fail at request time.
	it("has an API implementation for every API that its catalog uses", async () => {
		const provider = opencodeGoProvider();
		const modelByApi = new Map(provider.getModels().map((model) => [model.api, model]));
		expect(modelByApi.size).toBeGreaterThan(0);
		for (const [api, model] of modelByApi) {
			const signal = AbortSignal.abort();
			const message = await provider.stream(model, context, { apiKey: "test-key", signal }).result();
			expect(message.errorMessage ?? "", `API ${api}`).not.toMatch(/no API implementation/);
		}
	});
});
