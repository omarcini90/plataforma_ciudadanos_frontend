import { api } from './client.js';

export { api } from './client.js';
export { authApi } from './auth.js';
export { citizensApi } from './citizens.js';

export const usersApi = {
  list: (params) => api.get('/users', { params }).then((r) => r.data),
  get: (id) => api.get(`/users/${id}`).then((r) => r.data),
  create: (payload) => api.post('/users', payload).then((r) => r.data),
  update: (id, payload) => api.put(`/users/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/users/${id}`),
};

export const rolesApi = {
  list: () => api.get('/roles').then((r) => r.data),
  create: (payload) => api.post('/roles', payload).then((r) => r.data),
  update: (id, payload) => api.put(`/roles/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/roles/${id}`),
};

export const permissionsApi = {
  list: () => api.get('/permissions').then((r) => r.data),
};

export const supportsApi = {
  programs: () => api.get('/supports/programs').then((r) => r.data),
  createProgram: (p) => api.post('/supports/programs', p).then((r) => r.data),
  updateProgram: (id, p) => api.put(`/supports/programs/${id}`, p).then((r) => r.data),
  deleteProgram: (id) => api.delete(`/supports/programs/${id}`),
  types: () => api.get('/supports/types').then((r) => r.data),
  createType: (p) => api.post('/supports/types', p).then((r) => r.data),
  updateType: (id, p) => api.put(`/supports/types/${id}`, p).then((r) => r.data),
  deleteType: (id) => api.delete(`/supports/types/${id}`),
  byCitizen: (id) => api.get(`/supports/citizens/${id}`).then((r) => r.data),
  assign: (p) => api.post('/supports/citizens', p).then((r) => r.data),
  updateAssignment: (id, p) => api.put(`/supports/citizens/${id}`, p).then((r) => r.data),
  removeAssignment: (id) => api.delete(`/supports/citizens/${id}`),
};

export const catalogsApi = {
  list: (type, opts = {}) => {
    const params = {};
    if (type) params.type = type;
    if (opts.includeInactive) params.include_inactive = true;
    return api.get('/catalogs', { params }).then((r) => r.data);
  },
  create: (p) => api.post('/catalogs', p).then((r) => r.data),
  update: (id, p) => api.put(`/catalogs/${id}`, p).then((r) => r.data),
  remove: (id) => api.delete(`/catalogs/${id}`),

  areas: () => api.get('/catalogs/operational-areas').then((r) => r.data),
  createArea: (p) => api.post('/catalogs/operational-areas', p).then((r) => r.data),
  updateArea: (id, p) => api.put(`/catalogs/operational-areas/${id}`, p).then((r) => r.data),
  deleteArea: (id) => api.delete(`/catalogs/operational-areas/${id}`),

  /** Servicios por área (`operational_area_offerings`). Por defecto solo activos. */
  areaOfferings: (areaId, opts = {}) =>
    api
      .get(`/catalogs/operational-areas/${areaId}/offerings`, {
        params: opts.includeInactive ? { include_inactive: true } : {},
      })
      .then((r) => r.data),
  createOffering: (areaId, p) =>
    api.post(`/catalogs/operational-areas/${areaId}/offerings`, p).then((r) => r.data),
  updateOffering: (areaId, offeringId, p) =>
    api
      .put(`/catalogs/operational-areas/${areaId}/offerings/${offeringId}`, p)
      .then((r) => r.data),

  colonias: () => api.get('/catalogs/colonias').then((r) => r.data),
  createColonia: (p) => api.post('/catalogs/colonias', p).then((r) => r.data),
  updateColonia: (id, p) => api.put(`/catalogs/colonias/${id}`, p).then((r) => r.data),
  deleteColonia: (id) => api.delete(`/catalogs/colonias/${id}`),

  /** Tabla fuente `secciones` (FK de `c_coordinates.IDSeccion`). */
  secciones: (params) => api.get('/catalogs/secciones', { params }).then((r) => r.data),
  createSeccion: (p) => api.post('/catalogs/secciones', p).then((r) => r.data),
  deleteSeccion: (id) => api.delete(`/catalogs/secciones/${id}`),

  /** Distritos derivados de `secciones.distrito`. */
  distritos: () => api.get('/catalogs/distritos').then((r) => r.data),

  /** Tabla fuente `territoriales`. */
  territoriales: () => api.get('/catalogs/territoriales').then((r) => r.data),
  createTerritorial: (p) => api.post('/catalogs/territoriales', p).then((r) => r.data),
  updateTerritorial: (id, p) =>
    api.put(`/catalogs/territoriales/${id}`, p).then((r) => r.data),
  deleteTerritorial: (id) => api.delete(`/catalogs/territoriales/${id}`),

  /** Directorio enlace / promotor (editable). */
  directoryEnlaces: () => api.get('/catalogs/directory/enlaces').then((r) => r.data),
  createDirectoryEnlace: (p) =>
    api.post('/catalogs/directory/enlaces', p).then((r) => r.data),
  updateDirectoryEnlace: (id, p) =>
    api.put(`/catalogs/directory/enlaces/${id}`, p).then((r) => r.data),
  deleteDirectoryEnlace: (id) => api.delete(`/catalogs/directory/enlaces/${id}`),
  directoryEnlacePhoto: (id) =>
    api
      .get(`/catalogs/directory/enlaces/${id}/photo`, { responseType: 'blob' })
      .then((r) => r.data),
  uploadDirectoryEnlacePhoto: (id, file) => {
    const fd = new FormData();
    fd.append('file', file, file.name || 'photo.jpg');
    return api.post(`/catalogs/directory/enlaces/${id}/photo`, fd).then((r) => r.data);
  },
  clearDirectoryEnlacePhoto: (id) =>
    api.delete(`/catalogs/directory/enlaces/${id}/photo`).then((r) => r.data),

  directoryPromotores: () => api.get('/catalogs/directory/promotores').then((r) => r.data),
  createDirectoryPromotor: (p) =>
    api.post('/catalogs/directory/promotores', p).then((r) => r.data),
  updateDirectoryPromotor: (id, p) =>
    api.put(`/catalogs/directory/promotores/${id}`, p).then((r) => r.data),
  deleteDirectoryPromotor: (id) => api.delete(`/catalogs/directory/promotores/${id}`),
  directoryPromotorPhoto: (id) =>
    api
      .get(`/catalogs/directory/promotores/${id}/photo`, { responseType: 'blob' })
      .then((r) => r.data),
  uploadDirectoryPromotorPhoto: (id, file) => {
    const fd = new FormData();
    fd.append('file', file, file.name || 'photo.jpg');
    return api.post(`/catalogs/directory/promotores/${id}/photo`, fd).then((r) => r.data);
  },
  clearDirectoryPromotorPhoto: (id) =>
    api.delete(`/catalogs/directory/promotores/${id}/photo`).then((r) => r.data),

  directoryCots: () => api.get('/catalogs/directory/cots').then((r) => r.data),
  createDirectoryCot: (p) => api.post('/catalogs/directory/cots', p).then((r) => r.data),
  updateDirectoryCot: (id, p) =>
    api.put(`/catalogs/directory/cots/${id}`, p).then((r) => r.data),
  deleteDirectoryCot: (id) => api.delete(`/catalogs/directory/cots/${id}`),
  directoryCotPhoto: (id) =>
    api
      .get(`/catalogs/directory/cots/${id}/photo`, { responseType: 'blob' })
      .then((r) => r.data),
  uploadDirectoryCotPhoto: (id, file) => {
    const fd = new FormData();
    fd.append('file', file, file.name || 'photo.jpg');
    return api.post(`/catalogs/directory/cots/${id}/photo`, fd).then((r) => r.data);
  },
  clearDirectoryCotPhoto: (id) =>
    api.delete(`/catalogs/directory/cots/${id}/photo`).then((r) => r.data),
};

export const servicesApi = {
  list: (params) => api.get('/services', { params }).then((r) => r.data),
  get: (id) => api.get(`/services/${id}`).then((r) => r.data),
  create: (p) => api.post('/services', p).then((r) => r.data),
  update: (id, p) => api.put(`/services/${id}`, p).then((r) => r.data),
  changeStatus: (id, p) => api.patch(`/services/${id}/status`, p).then((r) => r.data),
};

export const surveysApi = {
  list: () => api.get('/surveys').then((r) => r.data),
  get: (id) => api.get(`/surveys/${id}`).then((r) => r.data),
  create: (p) => api.post('/surveys', p).then((r) => r.data),
  answer: (p) => api.post('/surveys/answers', p).then((r) => r.data),
};

export const mapsApi = {
  markers: (params) => api.get('/maps/markers', { params }).then((r) => r.data),
  sectionsGeoJson: () => api.get('/maps/sections/geojson').then((r) => r.data),
  serviceMarkers: (params) => api.get('/maps/service-markers', { params }).then((r) => r.data),
  programMarkers: (params) => api.get('/maps/program-markers', { params }).then((r) => r.data),
  stats: (params) => api.get('/maps/stats', { params }).then((r) => r.data),
  citizens: (params) => api.get('/maps/citizens', { params }).then((r) => r.data),
  directoryBySeccion: (seccion) =>
    api.get(`/maps/directory/by-seccion/${encodeURIComponent(seccion)}`).then((r) => r.data),
  enlacePhoto: (id) =>
    api
      .get(`/maps/directory/enlaces/${id}/photo`, { responseType: 'blob' })
      .then((r) => r.data),
  promotorPhoto: (id) =>
    api
      .get(`/maps/directory/promotores/${id}/photo`, { responseType: 'blob' })
      .then((r) => r.data),
  cotPhoto: (id) =>
    api
      .get(`/maps/directory/cots/${id}/photo`, { responseType: 'blob' })
      .then((r) => r.data),
};

export const reportsApi = {
  citizens: (params) => api.get('/reports/citizens', { params }).then((r) => r.data),
  exportCitizens: async (params) => {
    const response = await api.get('/reports/citizens/export', {
      params,
      responseType: 'blob',
      // Exportes completos pueden superar el timeout global de 30s.
      timeout: 300000,
    });
    const disposition = response.headers?.['content-disposition'] || '';
    const match = /filename="?([^"]+)"?/i.exec(disposition);
    const filename = match?.[1] || `reporte_ciudadanos_${Date.now()}.xlsx`;
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  },
};

/** Google Places y Geocoding vía backend (clave en servidor). */
export const geoApi = {
  googleMapsReady: () => api.get('/geo/google-maps-ready').then((r) => r.data),
  googleAutocomplete: (input) =>
    api.get('/geo/places/autocomplete', { params: { input } }).then((r) => r.data),
  googlePlaceDetails: (place_id) =>
    api.get('/geo/places/details', { params: { place_id } }).then((r) => r.data),
  geocode: (address) =>
    api.get('/geo/geocode', { params: { address } }).then((r) => r.data),
};

export const logsApi = {
  list: (params) => api.get('/logs', { params }).then((r) => r.data),
};

export const votingsApi = {
  sectionsGeoJson: () => api.get('/votings/sections/geojson').then((r) => r.data),
  sections2021: (params) => api.get('/votings/2021/sections', { params }).then((r) => r.data),
  section2021: (seccionId) =>
    api.get(`/votings/2021/sections/${seccionId}`).then((r) => r.data),
  mapSections2021: () => api.get('/votings/2021/map-sections').then((r) => r.data),
  summary2021: () => api.get('/votings/2021/summary').then((r) => r.data),
  coordinaciones2021: () => api.get('/votings/2021/coordinaciones').then((r) => r.data),
  sections2024: (params) => api.get('/votings/2024/sections', { params }).then((r) => r.data),
  section2024: (seccionId) =>
    api
      .get('/votings/2024/sections', { params: { seccion_id: seccionId, page: 1, page_size: 1 } })
      .then((r) => r.data?.items?.[0] ?? null),
  mapSections2024: () => api.get('/votings/2024/map-sections').then((r) => r.data),
  casillasBySection2024: (seccionId) =>
    api.get(`/votings/2024/sections/${seccionId}/casillas`).then((r) => r.data),
  summary2024: () => api.get('/votings/2024/summary').then((r) => r.data),
  coordinaciones2024: () => api.get('/votings/2024/coordinaciones').then((r) => r.data),
};
