<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const mapElement = ref(null)
const notice = ref('')
const searchQuery = ref('')
let map
let userMarker
const clinics = [
  { id: 1, name: 'Clayton Community Health Centre', type: 'General Practice', suburb: 'Clayton', phone: '(03) 9001 1234', lat: -37.9141, lng: 145.1293 },
  { id: 2, name: 'Springvale Medical Clinic', type: 'General Practice', suburb: 'Springvale', phone: '(03) 9002 5678', lat: -37.9488, lng: 145.1537 },
  { id: 3, name: 'Monash Pharmacy Plus', type: 'Pharmacy', suburb: 'Clayton', phone: '(03) 9003 9012', lat: -37.9166, lng: 145.1308 },
  { id: 4, name: 'Oakleigh Allied Health', type: 'Physiotherapy', suburb: 'Oakleigh', phone: '(03) 9004 3456', lat: -37.8991, lng: 145.0903 },
]
const filteredClinics = computed(() => { const query = searchQuery.value.trim().toLowerCase(); return clinics.filter((clinic) => !query || `${clinic.name} ${clinic.type} ${clinic.suburb}`.toLowerCase().includes(query)) })
function popup(clinic) { return `<strong>${clinic.name}</strong><br>${clinic.type}<br>${clinic.suburb}<br><a href="tel:${clinic.phone.replaceAll(/[^\d+]/g, '')}">${clinic.phone}</a>` }
function focusClinic(clinic) { map.setView([clinic.lat, clinic.lng], 15); L.popup().setLatLng([clinic.lat, clinic.lng]).setContent(popup(clinic)).openOn(map) }
function locateMe() { if (!navigator.geolocation) { notice.value = 'Your browser does not support location services.'; return }; navigator.geolocation.getCurrentPosition(({ coords }) => { const point = [coords.latitude, coords.longitude]; userMarker?.remove(); userMarker = L.marker(point).addTo(map).bindPopup('Your current location').openPopup(); map.setView(point, 13); notice.value = 'Your approximate location is shown on the map.' }, () => { notice.value = 'Location permission was not granted. You can still browse services.' }) }
onMounted(() => { map = L.map(mapElement.value).setView([-37.9133, 145.1305], 12); L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(map); clinics.forEach((clinic) => L.marker([clinic.lat, clinic.lng]).addTo(map).bindPopup(popup(clinic))) })
onBeforeUnmount(() => map?.remove())
</script>

<template>
  <main class="page"><h1>Find Services Near Me</h1><p>Search nearby clinics, pharmacies and allied-health services, then use location services to orient the map around you.</p><div class="map-controls"><label for="clinic-search">Search services<input id="clinic-search" v-model="searchQuery" type="search" placeholder="e.g. Clayton or pharmacy" /></label><button type="button" @click="locateMe">Use my location</button></div><p v-if="notice" role="status" aria-live="polite" class="notice">{{ notice }}</p><div ref="mapElement" class="map" aria-label="Interactive map of nearby health services"></div><p class="attribution-note">Map tiles by OpenStreetMap contributors. Your location is requested only when you select “Use my location”.</p><div class="service-list"><article v-for="clinic in filteredClinics" :key="clinic.id" class="clinic-card"><h2>{{ clinic.name }}</h2><p>{{ clinic.type }} · {{ clinic.suburb }}</p><p><a :href="`tel:${clinic.phone}`">{{ clinic.phone }}</a></p><button type="button" @click="focusClinic(clinic)">Show on map</button></article></div><p v-if="!filteredClinics.length" class="notice">No services match that search.</p></main>
</template>

<style scoped>
.map-controls { display:flex; align-items:end; gap:1rem; flex-wrap:wrap; margin:1rem 0; }.map-controls label { display:flex; flex-direction:column; gap:.3rem; font-weight:700; }.map-controls input { padding:.65rem; width:min(360px, 80vw); border:1px solid #73808c; border-radius:6px; font:inherit; }.map-controls button,.clinic-card button { padding:.65rem .9rem; background:var(--color-primary); color:white; border:0; border-radius:6px; cursor:pointer; font:inherit; }.map { height:420px; border-radius:10px; overflow:hidden; box-shadow:var(--shadow); }.notice { background:#eaf2f8; padding:.7rem; border-radius:6px; }.attribution-note { color:var(--color-text-muted); font-size:.86rem; margin-top:.4rem; }.service-list { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:1rem; margin-top:1.5rem; }.clinic-card { padding:1rem; }.clinic-card h2 { font-size:1.08rem; }
</style>
