import { getCert } from './app.js';
import data from '../data/data.json' with { type: 'json'};
const urls = data.urls;

getCert(urls, "./files");
