<script setup>
import { computed, ref } from 'vue'
import { exportCsv, exportPdf } from '../utils/export'

const props = defineProps({ title: { type: String, required: true }, columns: { type: Array, required: true }, rows: { type: Array, required: true }, filename: { type: String, required: true } })
const query = ref('')
const sortKey = ref(props.columns[0]?.key || '')
const direction = ref('asc')
const page = ref(1)
const pageSize = 5
const normalise = (value) => String(value ?? '').toLowerCase()
const filtered = computed(() => props.rows.filter((row) => props.columns.some((column) => normalise(row[column.key]).includes(query.value.toLowerCase()))))
const sorted = computed(() => [...filtered.value].sort((a, b) => normalise(a[sortKey.value]).localeCompare(normalise(b[sortKey.value])) * (direction.value === 'asc' ? 1 : -1)))
const totalPages = computed(() => Math.max(1, Math.ceil(sorted.value.length / pageSize)))
const paged = computed(() => sorted.value.slice((page.value - 1) * pageSize, page.value * pageSize))
function sort(key) { if (sortKey.value === key) direction.value = direction.value === 'asc' ? 'desc' : 'asc'; else { sortKey.value = key; direction.value = 'asc' }; page.value = 1 }
function format(value) { return value?.toDate ? value.toDate().toLocaleString() : value || '—' }
</script>

<template>
  <section class="table-section" :aria-label="title">
    <div class="table-heading"><div><h2>{{ title }}</h2><p>{{ filtered.length }} result{{ filtered.length === 1 ? '' : 's' }}</p></div><div class="exports"><button type="button" @click="exportCsv(filename, columns, sorted)">Export CSV</button><button type="button" @click="exportPdf(title, columns, sorted)">Export PDF</button></div></div>
    <label class="search-label">Search {{ title }}<input v-model="query" type="search" @input="page = 1" /></label>
    <div class="table-wrap"><table><thead><tr><th v-for="column in columns" :key="column.key" scope="col"><button type="button" @click="sort(column.key)">{{ column.label }} <span aria-hidden="true">{{ sortKey === column.key ? (direction === 'asc' ? '↑' : '↓') : '↕' }}</span></button></th></tr></thead><tbody><tr v-for="row in paged" :key="row.id"><td v-for="column in columns" :key="column.key">{{ format(row[column.key]) }}</td></tr><tr v-if="!paged.length"><td :colspan="columns.length">No matching records.</td></tr></tbody></table></div>
    <div class="pagination"><button type="button" :disabled="page === 1" @click="page--">Previous</button><span>Page {{ page }} of {{ totalPages }}</span><button type="button" :disabled="page === totalPages" @click="page++">Next</button></div>
  </section>
</template>

<style scoped>
.table-section { margin-top: 2.5rem; }.table-heading, .exports, .pagination { display:flex; gap:.7rem; align-items:center; justify-content:space-between; flex-wrap:wrap; }.table-heading p { color:var(--color-text-muted); }.exports button, .pagination button, th button { border:1px solid var(--color-primary); background:white; color:var(--color-primary); border-radius:5px; padding:.4rem .7rem; font:inherit; cursor:pointer; }.search-label { display:flex; flex-direction:column; max-width:360px; gap:.25rem; margin:1rem 0; font-weight:700; }.search-label input { padding:.6rem; border:1px solid #73808c; border-radius:5px; font:inherit; }.table-wrap { overflow-x:auto; border:1px solid var(--color-border); border-radius:8px; } table { width:100%; border-collapse:collapse; min-width:700px; } th,td { padding:.75rem; text-align:left; border-bottom:1px solid var(--color-border); } th { background:#eaf2f8; } th button { border:0; padding:0; font-weight:700; }.pagination { justify-content:center; margin-top:1rem; }.pagination button:disabled { opacity:.5; cursor:not-allowed; }
</style>
