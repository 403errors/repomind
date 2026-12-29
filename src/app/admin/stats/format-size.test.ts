import { describe, expect, it } from "vitest";
import { formatSize } from "./format-size";

describe("formatSize", () => {
    it("keeps fractional bytes in the byte unit", () => {
        expect(formatSize(0.5)).toBe("0.5 B");
        expect(formatSize(0)).toBe("0 B");
    });

    it("carries rounded values to the next unit", () => {
        expect(formatSize(1023.99)).toBe("1023.99 B");
        expect(formatSize(1023.999)).toBe("1 KB");
        expect(formatSize(1048570)).toBe("1023.99 KB");
        expect(formatSize(1048575)).toBe("1 MB");
        expect(formatSize(1073741000)).toBe("1 GB");
        expect(formatSize(1073741823)).toBe("1 GB");
    });

    it("retains ordinary output and the highest supported unit", () => {
        expect(formatSize(1024)).toBe("1 KB");
        expect(formatSize(1572864)).toBe("1.5 MB");
        expect(formatSize(50 * 1024 ** 3)).toBe("50 GB");
        expect(formatSize(1024 ** 4 - 1)).toBe("1024 GB");
        expect(formatSize(-1)).toBe("NaN undefined");
    });

    it("formats fractional chart ticks derived from byte counts", () => {
        const minSize = 103;
        const maxSize = 1128;
        const padding = Math.max(maxSize - minSize, 1024) * 0.1;
        const scaledMin = Math.max(0, minSize - padding);
        const scaledMax = maxSize + padding;
        const scaledRange = Math.max(1, scaledMax - scaledMin);
        const tickValue = scaledMax - scaledRange;

        expect(tickValue).toBe(0.5);
        expect(formatSize(tickValue)).toBe("0.5 B");
    });
});
