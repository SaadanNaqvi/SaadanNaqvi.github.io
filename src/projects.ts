export interface Project {
  name: string
  summary: string
  meta: string
  details: string
  code?: string
}

export const projects: Project[] = [
  {
    name: 'Pokémon VGC Engine',
    summary: 'Finds out which teams win from 8,583 scraped battle replays. In progress.',
    meta: 'C++, 2026',
    details:
      'It pulls replays from Pokémon Showdown, parses what happened in every battle and saves it for analysis. I am working on usage and win rates now. Next it will simulate battles to find the best six Pokémon, and which four to bring to each match. The repo is private for now.',
  },
  {
    name: 'P2P Chat',
    summary: 'Terminal chat with no server. The room survives its creator leaving.',
    meta: 'Rust, 2026',
    details:
      'Every peer listens for connections and opens its own, so the room is a full mesh over TCP. New peers get the list of everyone else when they join. It started as a normal client and server app, and I rebuilt it to remove the server. It runs on local connections and messages are not encrypted yet.',
    code: 'https://github.com/SaadanNaqvi/P2P-Chat-Program',
  },
  {
    name: 'TaskMaster',
    summary: "Lays a professional's movement over your own exercise video. Team project.",
    meta: 'Python, 2026',
    details:
      'You record a clip, pick a reference, and the app lines the two up in space so you can see where your form differs. The backend is FastAPI with a pose comparison pipeline. The app is built with Expo and React Native.',
  },
  {
    name: 'N-Body Simulation',
    summary: '10,000 particles at around 50 fps on a laptop. Brute force managed 350.',
    meta: 'C++, 2026',
    details:
      'A 3D gravity simulator drawn with OpenGL. A Barnes Hut octree groups distant particles together, which cuts the work per frame from O(n²) to O(n log n). Splitting the forces across CPU threads got it the rest of the way. Measured on an Apple M3.',
    code: 'https://github.com/SaadanNaqvi/N-Body-Simulation',
  },
  {
    name: 'Key Value Store',
    summary: 'Inserts 9.5% faster than std::unordered_map on 3 million items.',
    meta: 'C++, 2025',
    details:
      'A TCP server with its own hash table, using quadratic probing and an arena allocator. The network thread passes commands to the worker through a lock free queue. Lookups came out level with std::unordered_map.',
    code: 'https://github.com/SaadanNaqvi/Key-Value-Store',
  },
  {
    name: 'Option Pricer',
    summary: 'A Black Scholes trading simulator on real price history. Built with two teammates.',
    meta: 'C++, 2025',
    details:
      'Pick a stock, a strike price and an expiry, then watch the price play out on a live chart. At expiry you decide what to do with the option and see how your portfolio went. The interface is built with Raylib.',
    code: 'https://github.com/SaadanNaqvi/Black-Scholes-Option-Pricer',
  },
]
