import "../../registry/ui/button";
import "../../registry/ui/dialog";
import "../../registry/ui/combobox";
import "../../registry/ui/tabs";
import "../../registry/ui/popover";
import { mountAgentBridge } from "../../registry/lib/agent";

// Expose WebMCP agent bridge on window for interactive testing
(
  window as unknown as {
    __shadcnWebAgent?: ReturnType<typeof mountAgentBridge>;
  }
).__shadcnWebAgent = mountAgentBridge();
