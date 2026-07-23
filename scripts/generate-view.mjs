#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const VIEWS_DIR = path.resolve("src/views");

async function main() {
  const rl = readline.createInterface({ input: stdin, output: stdout });
  const answer = await rl.question("Nome da view: ");
  rl.close();

  const rawName = answer.trim();
  if (!rawName) {
    console.error("❌ O nome da view não pode ser vazio.");
    process.exit(1);
  }

  const kebabName = rawName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  const pascalName = kebabName
    .split("-")
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");

  const targetDir = path.join(VIEWS_DIR, kebabName);

  if (fs.existsSync(targetDir)) {
    console.error(`❌ A view "${kebabName}" já existe em src/views.`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  const indexVue = `<script setup lang="ts">
import type { ${pascalName}Props } from './${kebabName}.interface'

// defineProps<${pascalName}Props>()
</script>

<template>
  <div class="${kebabName}">
    <!-- view: ${pascalName} -->
  </div>
</template>

<style scoped>
</style>
`;

  const interfaceTs = `export interface ${pascalName}Props {
}
`;

  const specTs = `import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ${pascalName} from './index.vue'

describe('${pascalName}', () => {
  it('deve renderizar corretamente', () => {
    const wrapper = mount(${pascalName})
    expect(wrapper.exists()).toBe(true)
  })
})
`;

  fs.writeFileSync(path.join(targetDir, "index.vue"), indexVue);
  fs.writeFileSync(
    path.join(targetDir, `${kebabName}.interface.ts`),
    interfaceTs,
  );
  fs.writeFileSync(path.join(targetDir, `${kebabName}.spec.ts`), specTs);

  console.log(`✅ View "${kebabName}" criada em src/views/${kebabName}`);
}

main();
