// spec/calendar/readClock.md, "The reader sets aside written dates"; the surface under test is parseExplicitLocalDate, the day reader a phone proposal and a Calendar change share. The harness is deterministic: a fixed clock and zone, no runtime.
import { assert, it } from "@effect/vitest";
import { parseExplicitLocalDate } from "../src/request-time.vibe";

// A Monday in New York, so "tomorrow" and a bare weekday each read one way.
const now = new Date("2026-11-30T12:00:00.000Z");
const day = (text: string) =>
	parseExplicitLocalDate(text, "America/New_York", now);

it('A count after an ordinary English word names no date (spec/calendar/readClock.md, "The reader sets aside written dates")', () => {
	assert.deepStrictEqual(day("set 2 alarms for tomorrow at 8am"), {
		year: 2026,
		month: 12,
		day: 1,
	});
	assert.deepStrictEqual(day("set 5 reminders for friday at 9am"), {
		year: 2026,
		month: 12,
		day: 4,
	});
	assert.strictEqual(
		day("remind me to work out 3 times a week at 7am"),
		undefined,
	);
	assert.strictEqual(day("remind me about the sex ed talk at 7am"), undefined);
	assert.strictEqual(day("a week ago 2 people"), undefined);
});

it("A month or weekday written in another calendar language is still read", () => {
	assert.deepStrictEqual(day("sept 5"), { year: 2026, month: 9, day: 5 });
	assert.deepStrictEqual(day("enero 5, 2027"), {
		year: 2027,
		month: 1,
		day: 5,
	});
	assert.deepStrictEqual(day("setyembre 5"), { year: 2026, month: 9, day: 5 });
	assert.deepStrictEqual(day("mar 5"), { year: 2026, month: 3, day: 5 });
	assert.deepStrictEqual(day("el vie a las nueve"), {
		year: 2026,
		month: 12,
		day: 4,
	});
});
