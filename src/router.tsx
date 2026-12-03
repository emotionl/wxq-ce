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
      to: "/strategy",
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
  beforeLoad: () => {
    throw redirect({
      to: "/strategy",
      replace: true,
    });
  },
  component: PhasePage,
});

const strategyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/strategy",
  component: () => <GuidePage mode="strategy" />,
});

const counterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/counter",
  component: () => <GuidePage mode="counter" />,
});

const catchAllRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "$",
  beforeLoad: () => {
    throw redirect({
      to: "/strategy",
      replace: true,
    });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  phaseRoute,
  strategyRoute,
  counterRoute,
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
