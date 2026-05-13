import { mkdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE_URL = process.env.SCREENSHOT_URL || "http://127.0.0.1:8000/";
const OUT_DIR = new URL("./", import.meta.url);
const DEBUG_PORT = 9223;
const DEVICE_SCALE_FACTOR = Number(process.env.SCREENSHOT_SCALE || "2");

const shots = [
  {
    file: "01-hero-desktop.png",
    selector: ".hero",
    viewport: { width: 1440, height: 900 },
    includeHeader: true,
    note: "Hero and sticky header only.",
  },
  {
    file: "02-tools-ecosystem.png",
    selector: "#tools",
    viewport: { width: 1440, height: 900 },
    note: "Tool ecosystem and workflow strip.",
  },
  {
    file: "03-audience-media.png",
    selector: "#audience",
    viewport: { width: 1440, height: 1000 },
    note: "Audience cards and media block.",
  },
  {
    file: "04-before-after-workflow.png",
    selector: "#problems",
    viewport: { width: 1440, height: 900 },
    note: "Before/after transformation.",
  },
  {
    file: "05-results-program.png",
    selector: "#program",
    viewport: { width: 1440, height: 1000 },
    note: "Program section chosen because it is stronger than combining results and program in one cramped frame.",
  },
  {
    file: "06-pricing-mentor.png",
    selector: "#mentor",
    viewport: { width: 1440, height: 900 },
    note: "Mentor section chosen because pricing plus mentor does not fit cleanly together.",
  },
  {
    file: "07-application-desktop.png",
    selector: "#apply",
    viewport: { width: 1440, height: 1000 },
    note: "Application form and left conversion panel.",
  },
  {
    file: "08-mobile-hero.png",
    selector: ".hero",
    viewport: { width: 390, height: 844 },
    includeHeader: true,
    maxHeight: 844,
    note: "Optional mobile hero viewport.",
  },
];

class CdpClient {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();

    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getJson(url, attempts = 40) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      // Chrome may need a moment to open the debugging endpoint.
    }
    await delay(250);
  }
  throw new Error(`Could not connect to ${url}`);
}

async function connect() {
  const tabs = await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
  const page = tabs.find((item) => item.type === "page") ?? tabs[0];
  if (!page?.webSocketDebuggerUrl) {
    throw new Error("Chrome did not expose a page websocket.");
  }

  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  return new CdpClient(socket);
}

async function capture(client, shot) {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: shot.viewport.width,
    height: shot.viewport.height,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
    mobile: shot.viewport.width < 700,
  });
  await client.send("Page.navigate", { url: BASE_URL });
  await delay(900);
  await client.send("Runtime.evaluate", {
    expression: "document.fonts && document.fonts.ready",
    awaitPromise: true,
  });
  await client.send("Runtime.evaluate", {
    expression: "document.querySelectorAll('.reveal-item').forEach((item) => item.classList.add('is-visible'))",
  });
  await delay(250);

  const expression = `(() => {
    const target = document.querySelector(${JSON.stringify(shot.selector)});
    const header = document.querySelector(".site-header");
    if (!target) throw new Error("Missing selector: ${shot.selector}");
    const rect = target.getBoundingClientRect();
    const headerRect = header ? header.getBoundingClientRect() : { height: 0 };
    const y = rect.top + window.scrollY - (${shot.includeHeader ? "headerRect.height" : "0"});
    const h = rect.height + (${shot.includeHeader ? "headerRect.height" : "0"});
    return {
      x: 0,
      y: Math.max(0, Math.round(y)),
      width: Math.round(document.documentElement.clientWidth),
      height: Math.round(Math.min(${shot.maxHeight ?? 2000}, h))
    };
  })()`;

  const result = await client.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
  });
  const clip = result.result.value;

  const screenshot = await client.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: {
      x: clip.x,
      y: clip.y,
      width: clip.width,
      height: clip.height,
      scale: 1,
    },
  });

  await writeFile(new URL(shot.file, OUT_DIR), Buffer.from(screenshot.data, "base64"));
  return {
    file: shot.file,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
    outputWidth: Math.round(clip.width * DEVICE_SCALE_FACTOR),
    outputHeight: Math.round(clip.height * DEVICE_SCALE_FACTOR),
    ...clip,
    note: shot.note,
  };
}

await mkdir(OUT_DIR, { recursive: true });

const chrome = spawn(CHROME_PATH, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${DEBUG_PORT}`,
  "--user-data-dir=/tmp/neuropraktika-screenshot-chrome",
  "about:blank",
], {
  stdio: "ignore",
});

try {
  await getJson(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
  const client = await connect();
  await client.send("Page.enable");
  await client.send("Runtime.enable");

  const manifest = [];
  for (const shot of shots) {
    manifest.push(await capture(client, shot));
  }

  await writeFile(
    new URL("manifest.json", OUT_DIR),
    `${JSON.stringify(
      {
        baseUrl: BASE_URL,
        generatedAt: new Date().toISOString(),
        deviceScaleFactor: DEVICE_SCALE_FACTOR,
        shots: manifest,
      },
      null,
      2,
    )}\n`,
  );

  console.log(`Captured ${manifest.length} screenshots in screenshots/ at ${DEVICE_SCALE_FACTOR}x scale`);
} finally {
  chrome.kill();
}
