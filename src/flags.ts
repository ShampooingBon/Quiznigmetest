const params = new URLSearchParams(location.search);
/** ?connecte dans l'adresse : démarre sans compte. */
export const SKIP_LOGIN = params.has('connecte');
/** ?debug dans l'adresse : affiche les repères des yeux et de la bouche. */
export const DEBUG = params.has('debug');
