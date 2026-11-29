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
  phaseMeta,
  type PhaseKey,
} from "./data/lineups";
import { PhasePage } from "./pages/PhasePage";

export type PhaseSearch = {
  hero?: string;
  route?: string;
};

type ResolvedPhaseState = {
  hero: string | undefined;
  heroToken: string;
  lineupId: string | undefined;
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

  return {
    hero,
    heroToken: hero ?? "all",
    lineupId,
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
  }),
  beforeLoad: ({ params, search }) => {
    if (!isPhaseKey(params.phase)) {
      throw redirect({
        to: "/phase/$phase",
        params: { phase: "early" },
        search: {
          hero: "苏烈",
          route: "hailukong",
        },
        replace: true,
      });
    }

    const resolved = resolvePhaseState(params.phase, search);
    if (
      search.hero !== resolved.heroToken ||
      search.route !== resolved.lineupId
    ) {
      throw redirect({
        to: "/phase/$phase",
        params: { phase: params.phase },
        search: {
          hero: resolved.heroToken,
          route: resolved.lineupId,
        },
        replace: true,
      });
    }
  },
  component: PhasePage,
});

const routeTree = rootRoute.addChildren([indexRoute, phaseRoute]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
