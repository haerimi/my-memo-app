import type { StorybookConfig } from "@storybook/nextjs";

const config: StorybookConfig = {
  framework: "@storybook/nextjs", 
  stories: ["../app/ui/**/*.stories.tsx"],
  addons: ["@chromatic-com/storybook"],
};

export default config;