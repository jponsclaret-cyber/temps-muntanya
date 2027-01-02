# Temps a muntanya

Mapa del temps per al Pirineu, Catalunya i Espanya que compara 7 models meteorològics, amb el butlletí d'allaus de l'ICGC i les estacions del Meteocat.

La capa «Tot» ajunta cel, temperatura, vent mitjà i ràfega («24/56»), allaus i veredicte, i el vent es mou sobre el mapa (vent mitjà del model ICON; orientatiu, no el d’un cim).

El color del vent és progressiu i surt de les ràfegues als cims, i la capa «Neu» ensenya la neu nova prevista i el gruix mesurat a les estacions.

És només per a muntanya: no hi ha pobles ni ciutats. En apropar el mapa hi surten més cims del Pirineu i Catalunya, © col·laboradors d’OpenStreetMap, sota llicència [ODbL](https://opendatacommons.org/licenses/odbl/).

En triar un cim es dibuixa un radi de 25 km amb el pitjor de les pròximes 12 o 24 hores, els perills en colors i el cim més tranquil del voltant. No hi ha radar ni llamps en directe.

Les capes de temperatura i neu pinten el terreny segons l’altitud a partir del valor que els models donen als cims (estimació no comprovada amb estacions). El relleu ve de [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/): dades EU-DEM (Copernicus, finançat per la Unió Europea), ETOPO1 (NOAA), i GMTED2010 i SRTM (USGS).

Avisos oficials d’AEMET, Météo-France (6 departaments del Pirineu) i Andorra a través d’[EUMETNET – MeteoAlarm](https://www.meteoalarm.org); no inclou els del Meteocat. La carpeta `avisos-worker` és el programa (Cloudflare Workers) que els repeteix sense modificar-los. `zones.json`: delimitació de zones © AEMET i IGN Admin Express (Licence Ouverte), via france-geojson, simplificades.

A baix, un fil de temps continu de 7 dies; amb un cim triat hi surt la seva previsió cada 3 hores. Al telèfon, els botons del mapa queden darrere de «☰».

**És una ajuda per decidir, no una garantia.** Un temps favorable no vol dir que la ruta sigui segura.

Dades: [Open-Meteo](https://open-meteo.com/), [ICGC](https://bpa.icgc.cat/), [dades obertes de la Generalitat](https://analisi.transparenciacatalunya.cat/). Mapa: OpenStreetMap i OpenTopoMap (CC-BY-SA).

La carpeta `COMPROVACIO` serveix per comparar el càlcul de la pàgina amb el que van mesurar les estacions.

La capa «Neu, a terra ara» pinta on els satèl·lits han vist neu els últims 8 dies (VIIRS; imatges de NASA EOSDIS Global Imagery Browse Services, GIBS) i fa el blanc més intens segons el gruix que calculen els models.
