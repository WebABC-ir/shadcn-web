import "./playground.css";

// Core overlay, form, navigation, and disclosure primitives
import "../registry/ui/button";
import "../registry/ui/dialog";
import "../registry/ui/combobox";
import "../registry/ui/tabs";
import "../registry/ui/popover";
import { confirm } from "../registry/ui/alert-dialog";
import "../registry/ui/drawer";
import "../registry/ui/select";
import "../registry/ui/accordion";
import { toast } from "../registry/ui/toast";
import "../registry/ui/toggle-group";
import "../registry/ui/navigation-menu";
import "../registry/ui/date-picker";
import "../registry/ui/slider";
import "../registry/ui/command";
import "../registry/ui/tooltip";
import "../registry/ui/checkbox";
import "../registry/ui/switch";
import "../registry/ui/radio";
import "../registry/ui/menu";
import "../registry/ui/carousel";
import "../registry/ui/field";
import "../registry/ui/input";
import "../registry/ui/textarea";
import "../registry/ui/collapsible";
import "../registry/ui/progress";
import "../registry/ui/separator";
import "../registry/ui/avatar";
import "../registry/ui/hover-card";
import "../registry/ui/pagination";
import "../registry/ui/meter";
import "../registry/ui/scroll-area";
import "../registry/ui/toolbar";
import "../registry/ui/number-input";
import "../registry/ui/otp-input";
import "../registry/ui/password-input";
import "../registry/ui/rating";
import "../registry/ui/segmented-control";
import "../registry/ui/menubar";
import "../registry/ui/autocomplete";
import "../registry/ui/date-input";
import "../registry/ui/time-input";
import "../registry/ui/file-input";
import "../registry/ui/listbox";
import "../registry/ui/resizable";
import "../registry/ui/color-picker";
import "../registry/ui/image-cropper";
import "../registry/ui/label";
import "../registry/ui/timeline";
import "../registry/ui/token-input";
import "../registry/ui/tree";
import "../registry/ui/trigger-menu";
import "../registry/ui/waterfall";
import "../registry/ui/copy-button";
import "../registry/ui/before-after";
import "../registry/ui/announcement-bar";
import "../registry/ui/show-more";
import "../registry/ui/pricing-toggle";
import "../registry/ui/data-table";
import "../registry/ui/lightbox";
import "../registry/ui/toc";
import "../registry/ui/countdown";
import "../registry/ui/counter";
import "../registry/ui/back-to-top";
import "../registry/ui/reading-progress";
import "../registry/ui/sidebar";
import "../registry/ui/infinite-scroll";
import "../registry/ui/swatches";
import "../registry/ui/mini-cart";
import "../registry/ui/quick-view";
import "../registry/ui/product-gallery";
import "../registry/ui/sticky-atc";
import "../registry/ui/filter-bar";
import "../registry/ui/stepper";
import "../registry/ui/marquee";
import "../registry/ui/code-tabs";
import "../registry/ui/floating-label";
import "../registry/ui/password-strength";
import "../registry/ui/scroll-spy";
import "../registry/ui/inline-edit";
import "../registry/ui/confirm-button";
import "../registry/ui/split-button";
import "../registry/ui/loading-button";
import "../registry/ui/new-items-pill";
import "../registry/ui/reorder-list";
import "../registry/ui/blur-up-image";
import "../registry/ui/hold-to-confirm";
import "../registry/ui/expanding-search";
import "../registry/ui/hide-on-scroll";
import "../registry/ui/spark-bars";
import "../registry/ui/segment-meter";
import "../registry/ui/live-activity";
import "../registry/ui/icon-morph";
import "../registry/ui/snap-carousel";
import "../registry/ui/slider-detents";
import "../registry/ui/sticky-header";
import "../registry/ui/animated-pagination";
import "../registry/ui/scroll-shadow";
import "../registry/ui/command-bar";

import { mountAgentBridge } from "../registry/lib/agent";

// Mount WebMCP agent bridge and expose on window for browser automation & DevTools
const bridge = mountAgentBridge();
(
  window as unknown as {
    __shadcnWebAgent?: typeof bridge;
  }
).__shadcnWebAgent = bridge;

const html = document.documentElement;

// 1. Structural style switcher (8 official shadcn styles)
const styleSelect = document.getElementById(
  "pg-style-select",
) as HTMLSelectElement | null;
const styleBadge = document.getElementById("pg-style-badge");

function applyStyle(styleName: string) {
  html.dataset.shadcnStyle = styleName;
  if (styleBadge) {
    styleBadge.textContent = styleName;
  }
}

styleSelect?.addEventListener("change", () => {
  applyStyle(styleSelect.value);
});

// 2. Direction switcher (LTR / RTL)
const dirToggle = document.getElementById("pg-dir-toggle");
dirToggle?.addEventListener("click", () => {
  const nextDir = html.dir === "rtl" ? "ltr" : "rtl";
  html.dir = nextDir;
  dirToggle.textContent = `Dir: ${nextDir.toUpperCase()}`;
});

// 3. Color theme toggle (Light / Dark)
const themeToggle = document.getElementById("pg-theme-toggle");
themeToggle?.addEventListener("click", () => {
  const isDark = html.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Theme: Dark" : "Theme: Light";
});

// 4. Programmatic Alert Dialog confirm() demo
const confirmBtn = document.getElementById("pg-confirm-trigger");
const confirmResult = document.getElementById("pg-confirm-result");
confirmBtn?.addEventListener("click", async () => {
  const accepted = await confirm({
    title: "Delete deployment?",
    description:
      "This action removes the preview build immediately and cannot be undone.",
    confirmLabel: "Delete",
    cancelLabel: "Cancel",
  });
  if (confirmResult) {
    confirmResult.textContent = accepted
      ? "Last confirm(): confirmed"
      : "Last confirm(): cancelled";
  }
});

// 5. Toast triggers
document.getElementById("pg-toast-default")?.addEventListener("click", () => {
  toast({
    title: "Registry synced",
    description: "115 shadcn-web manifests are up to date.",
  });
});

document.getElementById("pg-toast-success")?.addEventListener("click", () => {
  toast.success({
    title: "Build succeeded",
    description: "dist/css/shadcn-web.min.css compiled in 18ms.",
  });
});

document.getElementById("pg-toast-error")?.addEventListener("click", () => {
  toast.error({
    title: "Request failed",
    description: "Upstream registry returned HTTP 503.",
  });
});

document.getElementById("pg-toast-promise")?.addEventListener("click", () => {
  const job = new Promise<string>((resolve) => {
    setTimeout(() => resolve("Deployed 111 components"), 900);
  });
  toast.promise(job, {
    loading: { title: "Publishing registry..." },
    success: (message) => ({
      title: "Published",
      description: message,
    }),
    error: { title: "Publish failed" },
  });
});

// 6. Command selection log + wired actions
const commandOutput = document.getElementById("pg-command-output");
document.getElementById("pg-command")?.addEventListener("select", (event) => {
  const detail = (event as CustomEvent<{ value?: string }>).detail;
  const value = detail?.value;
  if (!value) return;
  if (commandOutput) {
    commandOutput.textContent = `Selected command: ${value}`;
  }
  if (value === "toggle-rtl") {
    dirToggle?.click();
  } else if (value === "toggle-dark") {
    themeToggle?.click();
  } else if (value === "run-snapshot") {
    document.getElementById("pg-agent-snapshot")?.click();
  }
});

// 7. WebMCP Agent Bridge interactive inspector
const agentOutput = document.getElementById("pg-agent-output");

function renderAgentOutput(label: string, payload: unknown) {
  if (!agentOutput) return;
  const text =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
  agentOutput.textContent = `// ${label}\n${text}`;
}

document.getElementById("pg-agent-snapshot")?.addEventListener("click", () => {
  const result = bridge.tools.snapshot();
  renderAgentOutput("snapshot()", result);
});

document
  .getElementById("pg-agent-query")
  ?.addEventListener("click", async () => {
    const result = await bridge.tools.query({ kind: "tabs" });
    renderAgentOutput('query({ kind: "tabs" })', result);
  });

document.getElementById("pg-agent-act")?.addEventListener("click", async () => {
  const found = await bridge.tools.query({ kind: "tabs" });
  const targetRef = Array.isArray(found) ? found[0]?.ref : undefined;
  if (!targetRef) {
    renderAgentOutput("act()", {
      error: "Could not locate tabs component in snapshot.",
      found,
    });
    return;
  }
  const result = await bridge.tools.act({
    steps: [{ ref: targetRef, action: "setValue", args: ["webmcp"] }],
  });
  renderAgentOutput(
    `act({ steps: [{ ref: "${targetRef}", action: "setValue", args: ["webmcp"] }] })`,
    result,
  );
});

document.getElementById("pg-agent-tools")?.addEventListener("click", () => {
  renderAgentOutput("agentTools definitions", bridge.definitions);
});

// 8. Progress controls & textarea character counter
const progressEl = document.getElementById("pg-progress");
let progressValue = 60;

document
  .getElementById("pg-progress-advance")
  ?.addEventListener("click", () => {
    progressValue = Math.min(100, progressValue + 20);
    progressEl?.setAttribute("value", String(progressValue));
  });

document.getElementById("pg-progress-reset")?.addEventListener("click", () => {
  progressValue = 20;
  progressEl?.setAttribute("value", String(progressValue));
});

const textareaCounter = document.getElementById("pg-textarea-count");
document
  .getElementById("pg-textarea")
  ?.addEventListener("valuechange", (event) => {
    const value =
      (event as CustomEvent<{ value?: string }>).detail?.value ?? "";
    if (textareaCounter) {
      textareaCounter.textContent = `${value.length} / 160 characters`;
    }
  });

// 9. Pagination status & toolbar action readout
const paginationStatus = document.getElementById("pg-pagination-status");
document
  .getElementById("pg-pagination")
  ?.addEventListener("pagechange", (event) => {
    const page = (event as CustomEvent<{ value?: number }>).detail?.value;
    if (paginationStatus && typeof page === "number") {
      paginationStatus.textContent = `Page ${page} of 5`;
    }
  });

const toolbarOutput = document.getElementById("pg-toolbar-output");
document.querySelectorAll("[data-pg-toolbar-action]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.getAttribute("data-pg-toolbar-action");
    if (toolbarOutput && action) {
      toolbarOutput.textContent = `Last action: ${action}`;
    }
  });
});

// 10. Specialized inputs, rating, segmented control & menubar readouts
const ratingStatus = document.getElementById("pg-rating-status");
document
  .getElementById("pg-rating")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: number }>).detail?.value;
    if (ratingStatus && typeof value === "number") {
      ratingStatus.textContent = `Rating: ${value} / 5`;
    }
  });

const segmentedStatus = document.getElementById("pg-segmented-status");
document
  .getElementById("pg-segmented")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: string }>).detail?.value;
    if (segmentedStatus && value) {
      segmentedStatus.textContent = `Mode: ${value}`;
    }
  });

const menubarStatus = document.getElementById("pg-menubar-status");
document.querySelectorAll("[data-pg-menubar-action]").forEach((item) => {
  item.addEventListener("select", () => {
    const action = item.getAttribute("data-pg-menubar-action");
    if (menubarStatus && action) {
      menubarStatus.textContent = `Command: ${action}`;
    }
  });
});

// 11. Autocomplete, date/time inputs, listbox & resizable readouts
const autocompleteStatus = document.getElementById("pg-autocomplete-status");
document
  .getElementById("pg-autocomplete")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: string }>).detail?.value;
    if (autocompleteStatus) {
      autocompleteStatus.textContent = value ? `Matched: ${value}` : "";
    }
  });

const datetimeStatus = document.getElementById("pg-datetime-status");
let currentDate = "2026-11-02";
let currentTime = "09:30";

function syncDatetimeStatus() {
  if (datetimeStatus) {
    datetimeStatus.textContent = `${currentDate} · ${currentTime}`;
  }
}

document
  .getElementById("pg-date-input")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: string | null }>).detail
      ?.value;
    currentDate = value ?? "unset";
    syncDatetimeStatus();
  });

document
  .getElementById("pg-time-input")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: string | null }>).detail
      ?.value;
    currentTime = value ?? "unset";
    syncDatetimeStatus();
  });

const listboxStatus = document.getElementById("pg-listbox-status");
document
  .getElementById("pg-listbox")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: string }>).detail?.value;
    if (listboxStatus && value) {
      listboxStatus.textContent = `Selected: ${value}`;
    }
  });

const resizableStatus = document.getElementById("pg-resizable-status");
document
  .getElementById("pg-resizable")
  ?.addEventListener("layoutchange", (event) => {
    const layout = (event as CustomEvent<{ value?: number[] }>).detail?.value;
    if (resizableStatus && Array.isArray(layout) && layout.length >= 2) {
      resizableStatus.textContent = `Layout: ${Math.round(layout[0])}% / ${Math.round(layout[1])}%`;
    }
  });

// 12. Color picker, image cropper, tree, token input, trigger menu & waterfall
const colorStatus = document.getElementById("pg-color-status");
document
  .getElementById("pg-color-picker")
  ?.addEventListener("valuechange", (event) => {
    const value = (event as CustomEvent<{ value?: string }>).detail?.value;
    if (colorStatus && value) {
      colorStatus.textContent = value;
    }
  });

const cropperEl = document.getElementById("pg-cropper") as
  (HTMLElement & { src?: string }) | null;
const cropperStatus = document.getElementById("pg-cropper-status");
if (cropperEl) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#e2e8f0"/><circle cx="460" cy="120" r="52" fill="#f8fafc"/><path d="M0 240 160 130l130 95 140-115 210 130v120H0z" fill="#64748b"/><path d="M0 300l220-75 170 65 250-55v125H0z" fill="#1e293b"/></svg>';
  cropperEl.setAttribute(
    "src",
    `data:image/svg+xml,${encodeURIComponent(svg)}`,
  );
  cropperEl.addEventListener("cropchange", (event) => {
    const crop = (
      event as CustomEvent<{
        crop?: { x: number; y: number; width: number; height: number };
      }>
    ).detail?.crop;
    if (cropperStatus && crop) {
      cropperStatus.textContent = `${Math.round(crop.width)}×${Math.round(crop.height)}`;
    }
  });
}

const treeStatus = document.getElementById("pg-tree-status");
document.getElementById("pg-tree")?.addEventListener("valuechange", (event) => {
  const value = (event as CustomEvent<{ value?: string }>).detail?.value;
  if (treeStatus && value) {
    treeStatus.textContent = `Selected: ${value}`;
  }
});

const mentionItems = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "grace", label: "Grace Hopper" },
  { value: "linus", label: "Linus Torvalds" },
];

const tokenTriggerMenu = document.getElementById("pg-token-trigger-menu") as
  (HTMLElement & { triggers?: unknown[] }) | null;
if (tokenTriggerMenu) {
  tokenTriggerMenu.triggers = [
    { char: "@", type: "mention", items: mentionItems },
  ];
}

const standaloneTriggerMenu = document.getElementById("pg-trigger-menu") as
  (HTMLElement & { triggers?: unknown[] }) | null;
const triggerStatus = document.getElementById("pg-trigger-status");
if (standaloneTriggerMenu) {
  standaloneTriggerMenu.triggers = [
    { char: "@", type: "mention", items: mentionItems },
  ];
  standaloneTriggerMenu.addEventListener("itemselect", (event) => {
    const item = (
      event as CustomEvent<{ item?: { label?: string; value?: string } }>
    ).detail?.item;
    if (triggerStatus && item?.label) {
      triggerStatus.textContent = `Inserted: ${item.label}`;
    }
  });
}

const waterfallEl = document.getElementById("pg-waterfall") as
  | (HTMLElement & {
      items?: Array<{
        value: string;
        label: string;
        start: number;
        duration: number;
      }>;
      getBarLabel?: (
        item: { value: string },
        timing: { start: number; duration: number },
      ) => string;
    })
  | null;
if (waterfallEl) {
  const trace = [
    { value: "document", label: "index.html", start: 0, duration: 120 },
    { value: "styles", label: "shadcn-web.css", start: 130, duration: 80 },
    { value: "registry", label: "ui-sdk.js", start: 140, duration: 240 },
    { value: "agent", label: "webmcp.js", start: 380, duration: 95 },
  ];
  const sizes: Record<string, string> = {
    document: "12 kB",
    styles: "34 kB",
    registry: "18 kB",
    agent: "4 kB",
  };
  waterfallEl.getBarLabel = (item, { start, duration }) =>
    `${sizes[item.value] ?? ""}, starts at ${start}ms, takes ${duration}ms`;
  waterfallEl.items = trace;
}

// 13. Infinite scroll feed demo
const infiniteScrollEl = document.getElementById("pg-infinite-scroll") as
  (HTMLElement & { done?: boolean }) | null;
const infiniteFeedList = document.getElementById("pg-infinite-feed-list");
let feedCount = 2;
infiniteScrollEl?.addEventListener("loadmore", () => {
  if (!infiniteFeedList) return;
  feedCount += 1;
  const li = document.createElement("li");
  li.className =
    "rounded-md border border-border bg-muted/30 px-3 py-2 text-xs";
  li.textContent = `Registry entry #${feedCount} loaded on demand`;
  infiniteFeedList.appendChild(li);
  if (feedCount >= 4) {
    infiniteScrollEl.done = true;
  }
});

// 14. Commerce Kit sticky Add-to-Cart demo
const stickyAtcStatus = document.getElementById("pg-sticky-atc-status");
document
  .getElementById("pg-sticky-atc")
  ?.addEventListener("addtocart", (event) => {
    const sku = (event as CustomEvent<{ sku?: string }>).detail?.sku ?? "";
    if (stickyAtcStatus) {
      stickyAtcStatus.textContent = sku ? `Added ${sku}` : "Added to cart";
    }
  });

// 15. Micro-UI & Action Controls demos
const confirmBtnStatus = document.getElementById("pg-confirm-btn-status");
document.getElementById("pg-confirm-btn")?.addEventListener("confirmed", () => {
  if (confirmBtnStatus) {
    confirmBtnStatus.textContent = "Confirmed";
  }
});

const splitStatus = document.getElementById("pg-split-status");
document
  .getElementById("pg-split-btn")
  ?.addEventListener("splitaction", (event) => {
    const action =
      (event as CustomEvent<{ action?: string }>).detail?.action ?? "";
    if (splitStatus && action) {
      splitStatus.textContent = `Action: ${action}`;
    }
  });

const pillStatus = document.getElementById("pg-pill-status");
document
  .getElementById("pg-new-items-pill")
  ?.addEventListener("revealitems", (event) => {
    const count = (event as CustomEvent<{ count?: number }>).detail?.count ?? 0;
    if (pillStatus) {
      pillStatus.textContent = `Revealed ${count} updates`;
    }
  });

// 16. Motion, Feedback & Data Micro-Primitives demos
const holdStatus = document.getElementById("pg-hold-status");
document
  .getElementById("pg-hold-confirm")
  ?.addEventListener("holdconfirmed", () => {
    if (holdStatus) {
      holdStatus.textContent = "Purge confirmed";
    }
  });

const expandingSearchStatus = document.getElementById(
  "pg-expanding-search-status",
);
document
  .getElementById("pg-expanding-search")
  ?.addEventListener("searchchange", (event) => {
    const value =
      (event as CustomEvent<{ value?: string }>).detail?.value ?? "";
    if (expandingSearchStatus) {
      expandingSearchStatus.textContent = value ? `Query: ${value}` : "";
    }
  });

const iconMorphStatus = document.getElementById("pg-icon-morph-status");
document
  .getElementById("pg-icon-morph")
  ?.addEventListener("morphchange", (event) => {
    const pressed = Boolean(
      (event as CustomEvent<{ pressed?: boolean }>).detail?.pressed,
    );
    if (iconMorphStatus) {
      iconMorphStatus.textContent = pressed ? "Active" : "Idle";
    }
  });

// 17. Layout, Navigation & Interactive Surfaces demos
const animatedPageStatus = document.getElementById("pg-animated-page-status");
document
  .getElementById("pg-animated-pagination")
  ?.addEventListener("pagechange", (event) => {
    const page = (event as CustomEvent<{ page?: number }>).detail?.page;
    if (animatedPageStatus && typeof page === "number") {
      animatedPageStatus.textContent = `Page ${page} of 5`;
    }
  });

const commandBarStatus = document.getElementById("pg-command-bar-status");
const commandBarEl = document.getElementById("pg-command-bar");
commandBarEl?.addEventListener("commandaction", (event) => {
  const detail = (event as CustomEvent<{ action?: string; count?: number }>)
    .detail;
  if (commandBarStatus && detail?.action) {
    commandBarStatus.textContent = `Ran ${detail.action} on ${detail.count ?? 0} items`;
  }
});
commandBarEl?.addEventListener("commandclear", () => {
  if (commandBarStatus) {
    commandBarStatus.textContent = "Selection cleared";
  }
});
