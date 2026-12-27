import { useEffect, useState } from "react";
import "../../registry/styles/theme.css";
import "../../registry/ui/button";
import "../../registry/ui/combobox";
import "../../registry/ui/dialog";
import "../../registry/ui/tabs";
import { toast } from "../../registry/ui/toast";
import { buttonVariants } from "../../registry/ui/button";
import { comboboxClasses } from "../../registry/ui/combobox";
import { dialogClasses } from "../../registry/ui/dialog";
import { tabsClasses } from "../../registry/ui/tabs";

const STYLES = [
  "vega",
  "nova",
  "maia",
  "lyra",
  "mira",
  "luma",
  "sera",
  "rhea",
] as const;

type ShadcnStyle = (typeof STYLES)[number];

export function App() {
  const [style, setStyle] = useState<ShadcnStyle>("vega");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [selectedCity, setSelectedCity] = useState<string>("");

  useEffect(() => {
    document.documentElement.dataset.shadcnStyle = style;
    document.documentElement.dir = dir;
  }, [style, dir]);

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">shadcn-web + React 19</h1>
          <p className="text-sm text-muted-foreground">
            Native Light DOM custom elements with zero React wrapper components.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Structural style"
            className="h-9 rounded-md border border-input bg-background px-2.5 text-sm"
            value={style}
            onChange={(e) => setStyle(e.target.value as ShadcnStyle)}
          >
            {STYLES.map((preset) => (
              <option key={preset} value={preset}>
                {preset}
              </option>
            ))}
          </select>

          <ui-button>
            <button
              type="button"
              className={buttonVariants({ variant: "outline", size: "sm" })}
              onClick={() => setDir((prev) => (prev === "ltr" ? "rtl" : "ltr"))}
            >
              Dir: {dir.toUpperCase()}
            </button>
          </ui-button>
        </div>
      </header>

      <ui-tabs default-value="dialog" className={tabsClasses.root}>
        <ui-tabs-list aria-label="Component demos" className={tabsClasses.list}>
          <ui-tabs-tab value="dialog">
            <button type="button" className={tabsClasses.trigger}>
              Dialog & Toast
            </button>
          </ui-tabs-tab>
          <ui-tabs-tab value="combobox">
            <button type="button" className={tabsClasses.trigger}>
              Combobox
            </button>
          </ui-tabs-tab>
        </ui-tabs-list>

        <ui-tabs-panel value="dialog" className={tabsClasses.panel}>
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <ui-dialog>
              <ui-dialog-trigger>
                <button type="button" className={buttonVariants()}>
                  Open Dialog
                </button>
              </ui-dialog-trigger>
              <ui-dialog-backdrop className={dialogClasses.backdrop} hidden />
              <ui-dialog-content className={dialogClasses.content} hidden>
                <ui-dialog-title className={dialogClasses.title}>
                  Zero-Wrapper React 19 Dialog
                </ui-dialog-title>
                <ui-dialog-description className={dialogClasses.description}>
                  Rendered directly with @ui-sdk/web Light DOM custom elements
                  and styled with Tailwind CSS v4.
                </ui-dialog-description>
                <div className={dialogClasses.footer}>
                  <ui-dialog-close>
                    <button
                      type="button"
                      className={buttonVariants({ variant: "outline" })}
                    >
                      Close
                    </button>
                  </ui-dialog-close>
                </div>
              </ui-dialog-content>
            </ui-dialog>

            <ui-button>
              <button
                type="button"
                className={buttonVariants({ variant: "secondary" })}
                onClick={() =>
                  toast.success({
                    title: "Saved from React 19",
                    description: `Active style: ${style} (${dir.toUpperCase()})`,
                  })
                }
              >
                Show Toast
              </button>
            </ui-button>
          </div>
        </ui-tabs-panel>

        <ui-tabs-panel value="combobox" className={tabsClasses.panel} hidden>
          <div className="flex max-w-sm flex-col gap-2 pt-3">
            <ui-combobox
              className={comboboxClasses.root}
              onChange={(event: Event) => {
                const detail = (event as CustomEvent<{ value?: string }>)
                  .detail;
                if (typeof detail?.value === "string") {
                  setSelectedCity(detail.value);
                }
              }}
            >
              <ui-combobox-input>
                <input
                  type="text"
                  aria-label="Choose a city"
                  placeholder="Search city..."
                  className={comboboxClasses.input}
                />
              </ui-combobox-input>
              <ui-combobox-popup className={comboboxClasses.popup} hidden>
                <ui-combobox-list className={comboboxClasses.list}>
                  <ui-combobox-option
                    value="new-york"
                    className={comboboxClasses.option}
                  >
                    New York
                  </ui-combobox-option>
                  <ui-combobox-option
                    value="tokyo"
                    className={comboboxClasses.option}
                  >
                    Tokyo
                  </ui-combobox-option>
                  <ui-combobox-option
                    value="dubai"
                    className={comboboxClasses.option}
                  >
                    Dubai
                  </ui-combobox-option>
                </ui-combobox-list>
              </ui-combobox-popup>
            </ui-combobox>
            {selectedCity ? (
              <p className="text-xs text-muted-foreground">
                Selected: <strong>{selectedCity}</strong>
              </p>
            ) : null}
          </div>
        </ui-tabs-panel>
      </ui-tabs>

      <ui-toast-region aria-label="Notifications" />
    </main>
  );
}

export default App;
