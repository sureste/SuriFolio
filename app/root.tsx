import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { CRTOverlay } from "./CRTOverlay";
import { GameNav } from "./GameNav";
import { SceneTransition } from "./SceneTransition";
import { useNavigate } from "react-router";
import { StarField } from "./StarField";
import logo from "/logo.png";
export const links: Route.LinksFunction = () => [
  { rel: "icon", href: logo, type: "image/png" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Press+Start+2P&:wght@400..700&display=swap",
}
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="crt-flicker">
        <CRTOverlay scanlineOpacity={0.10} vignetteStrength={0.5} />
        <StarField shootingStars={true} direction="drift" />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const showNav = pathname !== '/';
  return (
    <>
      {/* TODO: Replace this temporary mobile/tablet blocker with responsive layouts. */}
      <main className="flex min-h-screen items-center justify-center px-6 text-center xl:hidden">
        <section className="flex max-w-xl flex-col gap-5 border-8 border-white bg-black p-6 text-white pixel-frame">
          <p className="text-sm text-green-500">WORK IN PROGRESS</p>
          <h1 className="text-lg leading-8">SuriFolio is desktop-only for now</h1>
          <p className="text-xs leading-6 text-gray-300">
            The mobile and tablet version is still being tuned. Please check back later
            from a larger screen.
          </p>
        </section>
      </main>

      <div className={showNav ? "app-shell has-game-nav hidden xl:block" : "app-shell hidden xl:block"}>
        {showNav && <GameNav />}
        <SceneTransition>
          <main className="route-content">
            <Outlet />
          </main>
        </SceneTransition>
      </div>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }
const navigate = useNavigate();
  return (
    <main className="w-full h-[100dvh] flex items-center justify-center p-4" >
        <div className="max-w-[500px] w-full space-y-6  border-8 border-white pixel-frame">
          <div className="w-full bg-white flex justify-between " >
            <p className="text-black">
              Error!!
            </p>
            
          </div>
          <nav className="p-6">
            <p className="leading-6 text-gray-700 dark:text-gray-200 text-center">
              Error: {message} {details}
            </p>
            <div className="flex justify-around w-full gap-4 mt-8" >
            <button className="border-4 border-white bg-white pixel-frame-sm text-black cursor-pointer" onClick={() => navigate('/')} >
              Return
            </button>
            </div>
          </nav>
        </div>
    </main>
  );
}
