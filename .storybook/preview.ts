/// <reference types="next" />
/// <reference types="next/image-types/global" />

import "../app/globals.css"; 
import type { Preview } from "@storybook/nextjs";

const preview: Preview = {
  parameters: {
    layout: "padded",
  },
};

export default preview;