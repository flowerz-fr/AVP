import './assets/main.css'
import Workshop from '@/stores/Workshop'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useWorkshopStore } from "@/stores/workshopStore"

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// because data such as image name or coordinates are not included inside csv input files and are constant through time they are hardcoded here
const workshopCoordinates = [
  { // MAPu
    workshop: "MAPu",
    x: -1.883827326956748,
    y: 49.6795108972554,
    image: "MAPu",
    color: "green",
    description: "L'atelier Moyenne Activité Plutonium assurait la purification des solutions de nitrate de plutonium, puis la conversion en oxyde de plutonium (PuO₂) (précipitation oxalique + calcination) et le premier conditionnement du PuO₂ en boîtes"
  },
  { // MAU
    workshop: "MAU",
    x: -1.8832402885417423,
    y: 49.67954101142942,
    image: "MAU",
    color: "green",
    description: "L'atelier Moyenne Activité Uranium assurait la séparation U/Pu, la purification de l’uranium et l’entreposage de l’uranium sous forme de nitrate d’uranyle (uranyl nitrate)."
  },
  { // HADE
    workshop: "HADE",
    x: -1.8802, // + goes left
    y: 49.6789, // + goes up
    image: "HADE",
    color: "green",
    description: "L'atelier Haute Activité Dissolution Extraction assurait la dissolution des combustibles UNGG, la clarification des jus de dissolution puis la partition U/Pu et des produits de fission"
  },
  { // HAPF
    workshop: "HAPF",
    x: -1.8820212273908794,
    y: 49.67867961279319,
    image: "HAPF",
    color: "green",
    description: "L'atelier Haute Activité Produits de Fission assurait la concentration des produits de fission "
  },
  { // DEG
    workshop: "DEG",
    x: -1.8801696050909698,
    y: 49.67833007041946,
    image: "DEG",
    color: "green",
    description: "L'atelier DEGainage assurait le déchargement, l'entreposage en piscine, le déchemisage (retrait de la chemise en graphite) et enfin le dégainage (retrait de la gaine de magnésium) des combustibles UNGG."
  },
  { // HAO SUD
    workshop: "HAO SUD",
    x: -1.8794269145908231,
    y: 49.6786169475036,
    image: "HAO SUD",
    color: "orange",
    description: "L'atelier Haute Activité Oxyde Sud assurait le cisaillage, la dissolution des éléments combustibles à eau légère et la clarification des jus de dissolution "
  },
  { // HAO SILO
    workshop: "HAO SILO",
    x: -1.8789507853151974,
    y: 49.67835459716562,
    image: "HAO SUD",
    color: "orange",
    description: "Le silo Haute Activité Oxyde assurait l'entreposage en vrac des coques, embouts et fines issus du cisaillage et de la dissolution des assemblages de combustible UOx (eau légère)"
  },
  { // HAO NORD
    workshop: "HAO NORD",
    x: -1.8792494400861983,
    y: 49.678927508185325,
    image: "HAO SUD",
    color: "orange",
    description: "L'atelier Haute Activité Oxyde Nord assurait le déchargement et l'entreposage dans des paniers des assemblages de combustible UOx (eau légère)"
  },
  { // HAO NV FILT
    workshop: "HAO NV FILT",
    x: -1.8788788744330702,
    y: 49.67853679626833,
    image: "HAO SUD",
    color: "orange",
    description: "L'atelier Haute Activité Oxyde Nouvelle Filtration assurait la filtration de la piscine 907 de l'atelier HAO SUD qui servait au conditionnement en curseurs des coques et embouts"
  },
  { // DFG
    workshop: "RCD DFG",
    x: -1.8806905440894184,
    y: 49.678038027213205,
    image: "DFG V2",
    color: "green",
    description: "Le projet Déchets de Faible Granulométrie (DFG) vise à récupérer et conditionner divers déchets de faible granulométrie, tels que des résines et des boues, provenant de plusieurs décanteurs et fosses de l'atelier dégainage). L'objectif principal est d'immobiliser ces déchets dans une matrice cimentaire afin de les éxpédier à l'ANDRA"
  },
  { // STE2
    workshop: "STE2",
    x: -1.8861,
    y: 49.6787,
    image: "STE2",
    color: "blue",
    description: "La Station de Traitment des Effluents n°2 (STE2) assurait le traitement, avant rejet en mer, des effluents liquides de faible et moyenne activités en provenance des ateliers de l’usine UP2-400. Le traitement des effluents « A » consistait à précipiter les éléments radioactifs dans des résidus solides (appelés « boues de traitement »). Les effluents « V » sont neutralisés, filtrés et vérifiés avant rejet. Ces opérations se déroulent dans l’atelier STE-V de l’INB 38."
  },
  { // SILO 130
    workshop: "RCD SILO 130",
    x: -1.8962946221881225,
    y: 49.68287149293147,
    image: "SILO 130",
    color: "blue",
    description: "Le projet de Reprise et de Conditionnement des Déchets anciens (RCD) du silo 130 vise à extraire puis conditionner les déchets UNGG (chemises graphite, effluents, boues, terres et gravats) de ce silo. Il se décompose en quatre phases principales : la reprise des déchets solides UNGG (phase 1), la vidange des effluents liquides pour traitement (phase 2), la reprise des déchets résiduels et boues (phase 3) et enfin la reprise des terres et gravats(phase 4)."
  },
  { // SILO 115
    workshop: "RCD SILO 115",
    x: -1.8880871795877567,
    y: 49.67821059782776,
    image: "SILO 115",
    color: "blue",
    description: "Le projet de Reprise et de Conditionnement des Déchets anciens (RCD) du silo 115 a pour objectif l'extraction et le conditionnement des déchets UNGG qu'il contient. La stratégie actuelle prévoit la reprise et le tri du graphite. Les autres déchets (magnésiens, petits déchets, etc.) sont quant à eux entreposés temporairement en fûts ECE en attendant une phase ultérieure de conditionnement définitif"
  },
  { // ELAN IIB
    workshop: "ELAN IIB",
    x: -1.8815146014437971,
    y: 49.67742360418538,
    image: "ELAN IIB",
    color: "red",
    description: "L'atelier ELAN IIB assurait la fabrication de sources scellées de césium 137 et de strontium 90"
  },
  { // RCB
    workshop: "RCD RCB",
    x: -1.8854473476890234,
    y: 49.67845069667257,
    image: "RCB",
    color: "blue",
    description: "Le projet RCB concerne la reprise des boues des silos 550-10 à 15 de l’atelier STE2-A et 550-17 de l’atelier STE-V/NSB jusqu’à leur traitement/conditionnement. Les silos de l’atelier STE2 assurent l’entreposage des résidus issus du traitement des effluents « A ». Ces résidus sont appelés « boues »."
  },
  {
    workshop: "RCD HAO",
    x: -1.878912524840814,
    y: 49.678275600442845,
    image: "HAO",
    color: "orange",
    description: "Le projet de Reprise et de Conditionnement des Déchets anciens (RCD) du silo HAO a pour objectif de reprendre les coques, embouts, fines de cisaillage et résines entreprosés en vrac ou en curseurs. La stratégie consiste à les extraire, à trier les coques et embouts pour les conditionner en colis CSD-C, et à cimenter les fines et résines en colis CFR HAO, le tout étant entreposé dans l'attente d'une filière de stockage adaptée   "
  },
  {
    workshop: "RCD SOC",
    x: -1.8801212374169438,
    y: 49.67805771038741,
    image: "SOC",
    color: "orange",
    description: "Le Stockage Organisé des Coques (SOC) assure l'entreposage en piscine de curseurs contenant les coques et embouts issus du cisaillage des assemblages de combustiles usés"
  },
  {
    workshop: "PLH",
    x: -1.879393069004493,
    y: 49.67826777974372,
    image: "HAO",
    color: "orange",
    description: "Description xxxx"
  },
]

fetch("/data/actuel_dem.csv")
  .then(response => response.text())
  .then(data => {
    var i
    const rows = data.split("\n")
    rows.shift()
    rows.forEach(row => {
      i = 0
      const columns = row.split(",")
      if(columns.length == 0)
        return
      workshopCoordinates.every(workshop => {
        if(workshop.workshop == columns[0])
          return false
        i++
        return true
      })
      useWorkshopStore().addWorkshop(new Workshop(columns[0], columns[1], columns[2], columns[3], columns[4], columns[5], columns[6], columns[7], columns[8], columns[9], columns[10], columns[11], columns[12], columns[13], "", "", columns[14], columns[15], workshopCoordinates[i].x, workshopCoordinates[i].y, workshopCoordinates[i].image, workshopCoordinates[i].color, workshopCoordinates[i].description))
    })
  })
fetch("/data/ancien_dem.csv")
  .then(response => response.text())
  .then(data => {
    var i
    const rows = data.split("\n")
    rows.shift()
    rows.forEach(row => {
      i = 0
      const columns = row.split(",")
      if(columns.length == 0)
        return
      workshopCoordinates.every((workshop) => {
        if(workshop.workshop == columns[0])
          return false
        i++
        return true
      })
      useWorkshopStore().addOldWorkshop(new Workshop(columns[0], columns[1], columns[2], columns[3], columns[4], columns[5], columns[6], columns[7], columns[8], columns[9], columns[10], columns[11], columns[12], columns[13], "", "", columns[14], columns[15], workshopCoordinates[i].x, workshopCoordinates[i].y, workshopCoordinates[i].image, workshopCoordinates[i].color, workshopCoordinates[i].description))
    })
  })
fetch("/data/actuel_rcd.csv")
  .then(response => response.text())
  .then(data => {
    var i
    const rows = data.split("\n")
    rows.shift()
    rows.forEach(row => {
      i = 0
      const columns = row.split(",")
      if(columns.length == 0)
        return
      workshopCoordinates.every(workshop => {
        if(workshop.workshop == columns[0])
          return false
        i++
        return true
      })
      useWorkshopStore().addWorkshop(new Workshop(columns[0], columns[1], "",columns[2], columns[3], columns[4], columns[6], columns[5], columns[8], columns[7], columns[10], columns[9], columns[12], columns[11], columns[14], columns[13], columns[15], columns[16], workshopCoordinates[i].x, workshopCoordinates[i].y, workshopCoordinates[i].image, workshopCoordinates[i].color, workshopCoordinates[i].description))
    })
  })
fetch("/data/ancien_rcd.csv")
  .then(response => response.text())
  .then(data => {
    var i
    const rows = data.split("\n")
    rows.shift()
    rows.forEach(row => {
      i = 0
      const columns = row.split(",")
      if(columns.length == 0)
        return
      workshopCoordinates.every((workshop) => {
        if(workshop.workshop == columns[0])
          return false
        i++
        return true
      })
      useWorkshopStore().addOldWorkshop(new Workshop(columns[0], columns[1], "",columns[2], columns[3], columns[4], columns[6], columns[5], columns[8], columns[7], columns[10], columns[9], columns[12], columns[11], columns[14], columns[13], columns[15], columns[16], workshopCoordinates[i].x, workshopCoordinates[i].y, workshopCoordinates[i].image, workshopCoordinates[i].color, workshopCoordinates[i].description))
    })
  })

app.mount('#app')
