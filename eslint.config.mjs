import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const mensagemMock =
  "Mocks são proibidos: os testes usam o servidor e o banco de verdade (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    extends: [vitest.configs.recommended],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: mensagemMock,
          doMock: mensagemMock,
          importMock: mensagemMock,
          mocked: mensagemMock,
          mockObject: mensagemMock,
          fn: mensagemMock,
          spyOn: mensagemMock,
          stubGlobal: mensagemMock,
          stubEnv: mensagemMock,
        },
      ],
    },
  },
  prettier,
  // Substitui os arquivos ignorados por padrão pelo eslint-config-next.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
