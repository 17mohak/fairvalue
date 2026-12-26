import robots, { ENDLESS } from "./robots";

/** Robots.txt matching: rules are prefixes and "*" is any run of characters. */
const blocked = (path: string) =>
  ENDLESS.some((rule) => new RegExp(`^${rule.split("*").map((s) => s.replace(/[.?+^$()[\]{}|\\]/g, "\\$&")).join(".*")}`).test(path));

describe("robots.txt", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("closes the whole site before launch", () => {
    vi.stubEnv("FAIRVALUE_NOINDEX", "1");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("opens the public site except for its endless filtered views", () => {
    vi.stubEnv("FAIRVALUE_NOINDEX", "0");
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/", disallow: ENDLESS });
  });

  it.each(["/terminal?focus=386047&position=Defender", "/terminal/compare?ids=1", "/players/1-a?from=2&seq=3", "/players/1-a?seq=3"])(
    "keeps crawlers out of %s", (path) => expect(blocked(path)).toBe(true));

  it.each(["/", "/terminal", "/terminal/audit", "/players/1-a", "/stories", "/opengraph-image?0b51", "/players/1-a/opengraph-image?0b51"])(
    "leaves %s open", (path) => expect(blocked(path)).toBe(false));
});
