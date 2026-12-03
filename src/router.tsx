import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import {
  getCompatibleLineups,
  isPhaseKey,
  normalizeRoundForPhase,
  phaseMeta,
  PHASE_ROUNDS,
  type PhaseKey,
} from "./data/lineups";
import { GuidePage } from "./pages/GuidePage";
import { PhasePage } from "./pages/PhasePage";

export type PhaseSearch = {
  hero?: string;
  route?: string;
  round?: number;
};

type ResolvedPhaseState = {
  hero: string | undefined;
  heroToken: string;
  lineupId: string | undefined;
  round: number;
};

export function resolvePhaseState(
  phase: PhaseKey,
  search: PhaseSearch
): ResolvedPhaseState {
  const meta = phaseMeta[phase];
  const requestedHero = search.hero;
  const hero =
    requestedHero === "all"
      ? undefined
      : requestedHero && meta.heroes.includes(requestedHero)
        ? requestedHero
        : meta.heroes[0];
  const compatible = getCompatibleLineups(phase, hero);
  const lineupId =
    compatible.find((lineup) => lineup.id === search.route)?.id ??
    compatible[0]?.id;
  const round = normalizeRoundForPhase(
    search.round ?? PHASE_ROUNDS[phase].default,
    phase
  );

  return {
    hero,
    heroToken: hero ?? "all",
    lineupId,
    round,
  };
}

function RootLayout() {
  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <span className="backdrop-orb backdrop-orb-a" />
        <span className="backdrop-orb backdrop-orb-b" />
        <span className="backdrop-grid" />
      </div>
      <Outlet />
    </>
  );
}

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({
      to: "/phase/$phase",
      params: { phase: "early" },
      search: {
        hero: "苏烈",
        route: "hailukong",
        round: 1,
      },
    });
  },
});

const phaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/phase/$phase",
  validateSearch: (search: Record<string, unknown>): PhaseSearch => ({
    hero:
      typeof search.hero === "string" && search.hero
        ? search.hero
        : undefined,
    route:
      typeof search.route === "string" && search.route
        ? search.route
        : undefined,
    round: (() => {
      const value =
        typeof search.round === "number"
          ? search.round
          : typeof search.round === "string"
            ? Number(search.round)
            : Number.NaN;
      return Number.isFinite(value) ? Math.trunc(value) : undefined;
    })(),
  }),
  beforeLoad: ({ params, search }) => {
    if (!isPhaseKey(params.phase)) {
      throw redirect({
        to: "/phase/$phase",
        params: { phase: "early" },
        search: {
          hero: "苏烈",
          route: "hailukong",
          round: 1,
        },
        replace: true,
      });
    }

    const resolved = resolvePhaseState(params.phase, search);
    if (
      search.hero !== resolved.heroToken ||
      search.route !== resolved.lineupId ||
      search.round !== resolved.round
    ) {
      throw redirect({
        to: "/phase/$phase",
        params: { phase: params.phase },
        search: {
          hero: resolved.heroToken,
          route: resolved.lineupId,
          round: resolved.round,
        },
        replace: true,
      });
    }
  },
  component: PhasePage,
});

const guideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/guide",
  component: GuidePage,
});

const catchAllRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "$",
  beforeLoad: () => {
    throw redirect({
      to: "/phase/$phase",
      params: { phase: "early" },
      search: {
        hero: "苏烈",
        route: "hailukong",
        round: 1,
      },
      replace: true,
    });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  phaseRoute,
  guideRoute,
  catchAllRoute,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
