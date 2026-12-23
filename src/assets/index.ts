import heroStudio800 from './images/hero-800.webp';
import heroStudio1400 from './images/hero-1400.webp';
import serviceDockerInfra600 from './images/service_docker_infra-600.webp';
import serviceDockerInfra1200 from './images/service_docker_infra-1200.webp';
import projectAtopicaClinimetria600 from './images/project_atopica_clinimetria_1795465474956-600.webp';
import projectAtopicaClinimetria1200 from './images/project_atopica_clinimetria_1795465474956-1200.webp';
import projectBlogSaludAstro600 from './images/project_blog_salud_astro_1795465572395-600.webp';
import projectBlogSaludAstro1200 from './images/project_blog_salud_astro_1795465572395-1200.webp';
import projectFichioHce600 from './images/project_fichio_hce_1795466080207-600.webp';
import projectFichioHce1200 from './images/project_fichio_hce_1795466080207-1200.webp';
import projectGastarApp400 from './images/project_gastar_app-400.webp';
import projectGastarApp816 from './images/project_gastar_app-816.webp';
import projectMedicinaEstiloVida600 from './images/project_medicina_estilo_vida_1795465228125-600.webp';
import projectMedicinaEstiloVida1200 from './images/project_medicina_estilo_vida_1795465228125-1200.webp';
import projectMindskinWeb600 from './images/project_mindskin_web_1795465225886-600.webp';
import projectMindskinWeb1200 from './images/project_mindskin_web_1795465225886-1200.webp';
import projectRustTauriDesktop600 from './images/project_rust_tauri_desktop_1795464007349-600.webp';
import projectRustTauriDesktop1200 from './images/project_rust_tauri_desktop_1795464007349-1200.webp';
import projectSimplexEcommerce600 from './images/project_simplex_ecommerce_1795465473381-600.webp';
import projectSimplexEcommerce1200 from './images/project_simplex_ecommerce_1795465473381-1200.webp';
import projectClinidermApp600 from './images/project_cliniderm_app-600.webp';
import projectClinidermApp1200 from './images/project_cliniderm_app-1200.webp';
import projectMiscontrolesWeb600 from './images/project_miscontroles_web-600.webp';
import projectMiscontrolesWeb1200 from './images/project_miscontroles_web-1200.webp';
import projectVitaltrackClinical600 from './images/project_vitaltrack_clinical_1795465474706-600.webp';
import projectVitaltrackClinical1200 from './images/project_vitaltrack_clinical_1795465474706-1200.webp';

// All visual assets are imported so Vite can fingerprint, hash and optimize them.
// Referencing files by URL string ("public/") skips that pipeline.

export {default as logoLight} from './brand/logo-light.webp';
export {default as logoDark} from './brand/logo-dark.webp';
export {default as logoMono} from './brand/logo-mono.webp';

export interface ImageAsset {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export const heroStudio: ImageAsset = {
  src: heroStudio1400,
  srcSet: `${heroStudio800} 800w, ${heroStudio1400} 1400w`,
  width: 1400,
  height: 700,
};

export const serviceDockerInfra: ImageAsset = {
  src: serviceDockerInfra1200,
  srcSet: `${serviceDockerInfra600} 600w, ${serviceDockerInfra1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectAtopicaClinimetria: ImageAsset = {
  src: projectAtopicaClinimetria1200,
  srcSet: `${projectAtopicaClinimetria600} 600w, ${projectAtopicaClinimetria1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectBlogSaludAstro: ImageAsset = {
  src: projectBlogSaludAstro1200,
  srcSet: `${projectBlogSaludAstro600} 600w, ${projectBlogSaludAstro1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectFichioHce: ImageAsset = {
  src: projectFichioHce1200,
  srcSet: `${projectFichioHce600} 600w, ${projectFichioHce1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectGastarApp: ImageAsset = {
  src: projectGastarApp816,
  srcSet: `${projectGastarApp400} 400w, ${projectGastarApp816} 816w`,
  width: 816,
  height: 657,
};

export const projectMedicinaEstiloVida: ImageAsset = {
  src: projectMedicinaEstiloVida1200,
  srcSet: `${projectMedicinaEstiloVida600} 600w, ${projectMedicinaEstiloVida1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectMindskinWeb: ImageAsset = {
  src: projectMindskinWeb1200,
  srcSet: `${projectMindskinWeb600} 600w, ${projectMindskinWeb1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectRustTauriDesktop: ImageAsset = {
  src: projectRustTauriDesktop1200,
  srcSet: `${projectRustTauriDesktop600} 600w, ${projectRustTauriDesktop1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectSimplexEcommerce: ImageAsset = {
  src: projectSimplexEcommerce1200,
  srcSet: `${projectSimplexEcommerce600} 600w, ${projectSimplexEcommerce1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectVitaltrackClinical: ImageAsset = {
  src: projectVitaltrackClinical1200,
  srcSet: `${projectVitaltrackClinical600} 600w, ${projectVitaltrackClinical1200} 1200w`,
  width: 1200,
  height: 896,
};

export const projectClinidermApp: ImageAsset = {
  src: projectClinidermApp1200,
  srcSet: `${projectClinidermApp600} 600w, ${projectClinidermApp1200} 1200w`,
  width: 1200,
  height: 900,
};

export const projectMiscontrolesWeb: ImageAsset = {
  src: projectMiscontrolesWeb1200,
  srcSet: `${projectMiscontrolesWeb600} 600w, ${projectMiscontrolesWeb1200} 1200w`,
  width: 1200,
  height: 900,
};
