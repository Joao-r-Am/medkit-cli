<template>
  <div class="overflow-x-auto">
    <DataTable
      :value="data"
      :loading="loading"
      paginator
      :rows="rows"
      :first="first"
      :totalRecords="totalRecords"
      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
      :rowsPerPageOptions="[10, 25, 50]"
      tableStyle="min-width: 50rem"
      size="small"
      @page="emitPage"
    >
      <Column
        class=""
        v-for="col in columns"
        :key="col.field"
        :field="col.field"
        :header="col.header"
        :style="col.style"
      >
        <template #body="{ data }">
          <slot name="cell" :column="col" :data="data">
            {{ data[col.field] }}
          </slot>
        </template>
      </Column>

      <Column v-if="$slots.actions" header="" style="width: 8rem">
        <template #body="{ data }">
          <slot name="actions" :data="data" />
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup lang="ts">
  import { Column, DataTable } from "primevue";

  defineOptions({
    name: "AppTable",
  });

  /**
   * Column definition for the re-usable table.
   * @template T - The row data type.
   */
  interface ColumnDef<T = any> {
    /** Key in the data object used to display the cell value. */
    field: string;
    /** Text shown in the column header. */
    header: string;
    /** Optional CSS string applied to the column (e.g. "width: 25%"). */
    style?: string;
  }

  /**
   * Re-usable table component built on PrimeVue DataTable.
   *
   * @example
   * <Table
   *   :data="items"
   *   :columns="[{ field: 'name', header: 'Name' }]"
   *   :totalRecords="total"
   *   :loading="isLoading"
   *   :first="first"
   *   :rows="10"
   *   @page="handlePage"
   * >
   *   <template #cell="{ column, data }">
   *     <span v-if="column.field === 'status'">
   *       <Tag :value="data.status" />
   *     </span>
   *     <span v-else>{{ data[column.field] }}</span>
   *   </template>
   *   <template #actions="{ data }">
   *     <Button icon="pi pi-pencil" @click="edit(data)" />
   *     <Button icon="pi pi-trash" @click="remove(data)" severity="danger" />
   *   </template>
   * </Table>
   */
  const props = withDefaults(
    defineProps<{
      /** Array of items to display in the table. */
      data: any[];
      /** Column definitions that describe headers and field bindings. */
      columns: ColumnDef[];
      /** Total number of records (used by the paginator). */
      totalRecords?: number;
      /** Whether to show the loading overlay. */
      loading?: boolean;
      /** Number of rows to display per page. */
      rows?: number;
      /** Index of the first record shown (zero-based). */
      first?: number;
    }>(),
    {
      data: () => [],
      columns: () => [],
      totalRecords: 0,
      loading: false,
      rows: 10,
      first: 0,
    },
  );

  const emit = defineEmits<{
    /**
     * Emitted when the user changes page, page size, or navigates.
     * The parent should update `first` and `rows` accordingly.
     */
    (e: "page", payload: { first: number; rows: number }): void;
  }>();

  function emitPage(event: { first: number; rows: number }) {
    emit("page", event);
  }
</script>

<style>
  .p-datatable {
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(42, 26, 26, 0.06);
  }

  .p-datatable-thead > tr > th {
    background: var(--app-dark, #2a1a1a);
    color: white;
    font-weight: 500;
    font-size: 0.8125rem;
    padding: 8px 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .p-datatable-thead > tr > th .p-column-header-content {
    justify-content: flex-start;
  }

  .p-datatable-tbody > tr > td {
    padding: 8px 12px;
    font-size: 0.8125rem;
    border-bottom: 1px solid var(--app-border, #e7e5e4);
    color: #1f1f1f;
  }

  .p-datatable-tbody > tr:not(:hover) {
    background: white;
  }

  .p-datatable-tbody > tr:hover {
    background: var(--app-soft, #fbf2e3);
  }

  .p-paginator {
    background: linear-gradient(
      180deg,
      rgba(42, 26, 26, 0.72),
      rgba(55, 35, 35, 0.72)
    ) !important;
    padding: 4px 8px;
    gap: 2px;
  }

  .p-paginator-page {
    border-radius: 6px;
    color: rgba(255, 255, 255, 0.7);
    min-width: 28px;
    height: 28px;
    font-size: 0.8125rem;
    transition: all 0.1s ease;
  }

  .p-paginator-page:not(.p-highlight):hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  .p-paginator-page.p-highlight {
    background: rgba(255, 255, 255, 0.15);
    color: white;
  }

  .p-paginator-first,
  .p-paginator-prev,
  .p-paginator-next,
  .p-paginator-last {
    color: rgba(255, 255, 255, 0.7);
    min-width: 28px;
    height: 28px;
    border-radius: 6px;
    transition: all 0.1s ease;
  }

  .p-paginator-first:hover,
  .p-paginator-prev:hover,
  .p-paginator-next:hover,
  .p-paginator-last:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
  }

  .p-paginator .p-paginator-current {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.6);
  }

  .p-paginator .p-paginator-rpp-options {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.7);
    padding: 2px 4px;
  }

  .column {
    height: 0.4vh;
  }

  .p-paginator .p-paginator-rpp-options .p-select-label {
    font-size: 0.75rem;
  }
</style>
