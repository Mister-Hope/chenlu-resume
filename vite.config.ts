import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Plugin } from "vite";

import type { SiteMeta } from "./src/data/siteMeta.ts";
import { getSiteMeta } from "./src/data/siteMeta.ts";
import type { ResumeVariant } from "./src/types.ts";

/**
 * 把文本转义成可安全放进 HTML 属性值的形式。
 *
 * @param value - 原始文本
 * @returns 转义后的文本
 */
const escapeHtml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/**
 * 用站点元信息填充 index.html 的占位符。
 *
 * 有未登记的占位符残留时直接抛错，避免把 `{{...}}` 发到线上。
 *
 * @param siteMeta - 当前简历方向的元信息
 * @returns Vite 插件
 */
const htmlTemplate = (siteMeta: SiteMeta): Plugin => {
  const htmlTokens: Record<string, string> = {
    "{{SITE_LANG}}": siteMeta.lang,
    "{{SITE_LOCALE}}": siteMeta.locale,
    "{{SITE_AUTHOR}}": siteMeta.author,
    "{{SITE_TITLE}}": siteMeta.title,
    "{{SITE_DESCRIPTION}}": siteMeta.description,
    "{{SITE_URL}}": siteMeta.url,
    "{{SITE_OG_IMAGE}}": siteMeta.ogImage,
    "{{SITE_OG_IMAGE_WIDTH}}": String(siteMeta.ogImageWidth),
    "{{SITE_OG_IMAGE_HEIGHT}}": String(siteMeta.ogImageHeight),
    "{{SITE_THEME_COLOR}}": siteMeta.themeColor,
  };

  return {
    name: "resume-html-template",
    transformIndexHtml: {
      order: "pre",
      handler: (html): string => {
        const filled = Object.entries(htmlTokens).reduce(
          (output, [token, value]) => output.replaceAll(token, escapeHtml(value)),
          html,
        );
        const leftover = /\{\{[A-Z_]+\}\}/u.exec(filled);

        if (leftover) throw new Error(`index.html 存在未填充的占位符：${leftover[0]}`);

        return filled;
      },
    },
  };
};

/**
 * 构建模式到简历预设的映射；未知模式回退到教师预设。
 *
 * @param mode - Vite 构建模式
 * @returns 对应的简历预设
 */
const resolveVariant = (mode: string): ResumeVariant => {
  if (mode === "research") return "research";
  if (mode === "minimal") return "minimal";
  return "teaching";
};

export default defineConfig(({ mode }) => {
  const variant = resolveVariant(mode);

  return {
    plugins: [htmlTemplate(getSiteMeta(variant)), react(), tailwindcss()],
    server: {
      allowedHosts: true,
    },
  };
});
