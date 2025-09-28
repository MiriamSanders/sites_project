import sites from './sites_routes.js';
export function routesInit(app){
    app.use('/sites',sites);
}