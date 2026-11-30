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
import bombaEstanqueVwFull from "./bomba-estanque-vw.webp";
import bombaEstanqueVwSm from "./bomba-estanque-vw-sm.webp";
import vwMontanaFull from "./vw-montana.webp";
import vwMontanaSm from "./vw-montana-sm.webp";
import vwPatioFull from "./vw-patio.webp";
import vwPatioSm from "./vw-patio-sm.webp";
import servicioNocturnoFull from "./servicio-nocturno.webp";
import servicioNocturnoSm from "./servicio-nocturno-sm.webp";
import flotaLineasFull from "./flota-lineas.webp";
import flotaLineasSm from "./flota-lineas-sm.webp";
import llenadoPlazaFull from "./llenado-plaza.webp";
import llenadoPlazaSm from "./llenado-plaza-sm.webp";
import llenadoEstanqueFull from "./llenado-estanque.webp";
import llenadoEstanqueSm from "./llenado-estanque-sm.webp";
import llenadoEstanqueVerticalFull from "./llenado-estanque-vertical.webp";
import llenadoEstanqueVerticalSm from "./llenado-estanque-vertical-sm.webp";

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
  bombaEstanqueVw: { src: bombaEstanqueVwFull, srcSet: `${bombaEstanqueVwSm} 640w, ${bombaEstanqueVwFull} 1280w`, width: 1280, height: 720, alt: "Camión aljibe Volkswagen de 10 m³ junto a las tuberías del punto de carga" },
  vwMontana: { src: vwMontanaFull, srcSet: `${vwMontanaSm} 640w, ${vwMontanaFull} 1280w`, width: 1280, height: 720, alt: "Camión aljibe Volkswagen con la cordillera de fondo" },
  vwPatio: { src: vwPatioFull, srcSet: `${vwPatioSm} 640w, ${vwPatioFull} 1280w`, width: 1280, height: 720, alt: "Vista lateral de un camión aljibe Volkswagen estacionado" },
  servicioNocturno: { src: servicioNocturnoFull, srcSet: `${servicioNocturnoSm} 640w, ${servicioNocturnoFull} 1280w`, width: 1280, height: 720, alt: "Servicio de abastecimiento nocturno con bomba de carga" },
  flotaLineas: { src: flotaLineasFull, srcSet: `${flotaLineasSm} 640w, ${flotaLineasFull} 1280w`, width: 1280, height: 720, alt: "Camiones aljibe alineados en el punto de carga" },
  llenadoPlaza: { src: llenadoPlazaFull, srcSet: `${llenadoPlazaSm} 640w, ${llenadoPlazaFull} 1280w`, width: 1280, height: 720, alt: "Camión aljibe llenando un estanque de agua potable certificada" },
  llenadoEstanque: { src: llenadoEstanqueFull, srcSet: `${llenadoEstanqueSm} 640w, ${llenadoEstanqueFull} 1280w`, width: 1280, height: 960, alt: "Llenado de estanque con bomba y manguera desde el camión aljibe" },
  llenadoEstanqueVertical: { src: llenadoEstanqueVerticalFull, srcSet: `${llenadoEstanqueVerticalSm} 400w, ${llenadoEstanqueVerticalFull} 720w`, width: 720, height: 960, alt: "Camión aljibe abasteciendo un estanque desde la calle" },
};
