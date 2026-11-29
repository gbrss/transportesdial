import flotaPatioFull from "./flota-patio.webp";
import flotaPatioSm from "./flota-patio-sm.webp";
import mercedesL1624Full from "./mercedes-l1624.webp";
import mercedesL1624Sm from "./mercedes-l1624-sm.webp";
import tanquesBombasFull from "./tanques-bombas.webp";
import tanquesBombasSm from "./tanques-bombas-sm.webp";
import freightlinerVerticalFull from "./freightliner-vertical.webp";
import freightlinerVerticalSm from "./freightliner-vertical-sm.webp";
import tuberiasAguaFull from "./tuberias-agua.webp";
import tuberiasAguaSm from "./tuberias-agua-sm.webp";
import llenadoPozoFull from "./llenado-pozo.webp";
import llenadoPozoSm from "./llenado-pozo-sm.webp";
import flotaCieloFull from "./flota-cielo.webp";
import flotaCieloSm from "./flota-cielo-sm.webp";
import vwAljibeFull from "./vw-aljibe.webp";
import vwAljibeSm from "./vw-aljibe-sm.webp";
import aljibeLateralFull from "./aljibe-lateral.webp";
import aljibeLateralSm from "./aljibe-lateral-sm.webp";
import freightlinerFrenteFull from "./freightliner-frente.webp";
import freightlinerFrenteSm from "./freightliner-frente-sm.webp";
import bombaTraseraFull from "./bomba-trasera.webp";
import bombaTraseraSm from "./bomba-trasera-sm.webp";

export interface Photo { src: string; srcSet: string; width: number; height: number; alt: string }

export const media: Record<string, Photo> = {
  flotaPatio: { src: flotaPatioFull, srcSet: `${flotaPatioSm} 640w, ${flotaPatioFull} 1280w`, width: 1280, height: 720, alt: "Flota de camiones aljibe de Transportes Dial con la cordillera de fondo" },
  mercedesL1624: { src: mercedesL1624Full, srcSet: `${mercedesL1624Sm} 640w, ${mercedesL1624Full} 1280w`, width: 1280, height: 720, alt: "Camión aljibe Mercedes-Benz L 1624 de Transportes Dial" },
  tanquesBombas: { src: tanquesBombasFull, srcSet: `${tanquesBombasSm} 640w, ${tanquesBombasFull} 1280w`, width: 1280, height: 720, alt: "Estanques de acero inoxidable de 20 m³ con bombas y mangueras de carga" },
  freightlinerVertical: { src: freightlinerVerticalFull, srcSet: `${freightlinerVerticalSm} 400w, ${freightlinerVerticalFull} 720w`, width: 720, height: 1280, alt: "Camión Freightliner verde de Transportes Dial" },
  tuberiasAgua: { src: tuberiasAguaFull, srcSet: `${tuberiasAguaSm} 640w, ${tuberiasAguaFull} 1280w`, width: 1280, height: 720, alt: "Punto de carga de agua potable con camiones aljibe de 10, 15 y 20 m³" },
  llenadoPozo: { src: llenadoPozoFull, srcSet: `${llenadoPozoSm} 400w, ${llenadoPozoFull} 720w`, width: 720, height: 1280, alt: "Carga de agua potable en el punto de abastecimiento" },
  flotaCielo: { src: flotaCieloFull, srcSet: `${flotaCieloSm} 640w, ${flotaCieloFull} 1280w`, width: 1280, height: 720, alt: "Camiones aljibe estacionados en el punto de carga" },
  vwAljibe: { src: vwAljibeFull, srcSet: `${vwAljibeSm} 640w, ${vwAljibeFull} 1280w`, width: 1280, height: 720, alt: "Camión aljibe Volkswagen con estanque de acero inoxidable" },
  aljibeLateral: { src: aljibeLateralFull, srcSet: `${aljibeLateralSm} 640w, ${aljibeLateralFull} 1280w`, width: 1280, height: 720, alt: "Vista lateral de un camión aljibe de tres ejes" },
  freightlinerFrente: { src: freightlinerFrenteFull, srcSet: `${freightlinerFrenteSm} 640w, ${freightlinerFrenteFull} 1280w`, width: 1280, height: 720, alt: "Frente de un Freightliner verde con estanque aljibe" },
  bombaTrasera: { src: bombaTraseraFull, srcSet: `${bombaTraseraSm} 640w, ${bombaTraseraFull} 1280w`, width: 1280, height: 720, alt: "Bomba de carga y mangueras en la parte trasera de un aljibe" },
};
