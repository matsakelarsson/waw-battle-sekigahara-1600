[out:json][timeout:180];
// Modern works to leave out of the relief, 35.29-35.41 N, 136.40-136.60 E:
// railways (Tōkaidō Main Line 1883-89 with its Shinkansen and freight lines,
// Tōkaidō Shinkansen 1964, Yōrō line), the Meishin Expressway (1964-65) and
// Sekigahara IC, National Routes 21 and 365 and other main roads, cuttings,
// embankments, tunnels, bridges, dams, quarries, industrial land, golf courses,
// built-up land, the memorial museum and car parks.
(
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"](35.29,136.40,35.41,136.60);
  way["railway"](35.29,136.40,35.41,136.60);
  way["cutting"](35.29,136.40,35.41,136.60);
  way["embankment"](35.29,136.40,35.41,136.60);
  way["tunnel"](35.29,136.40,35.41,136.60);
  nwr["man_made"~"^(dam|dyke|embankment|cutting|weir|spoil_heap|works|wastewater_plant|tower|mast)$"](35.29,136.40,35.41,136.60);
  nwr["landuse"~"^(quarry|landfill|construction|brownfield|railway|industrial|residential|commercial|retail|military|reservoir|basin|religious|cemetery)$"](35.29,136.40,35.41,136.60);
  nwr["waterway"~"^(dam|weir)$"](35.29,136.40,35.41,136.60);
  nwr["leisure"~"^(golf_course|stadium|pitch|sports_centre|park|track)$"](35.29,136.40,35.41,136.60);
  nwr["amenity"~"^(parking|school)$"](35.31,136.42,35.39,136.56);
  nwr["power"~"^(plant|substation|line)$"](35.29,136.40,35.41,136.60);
);
out geom;
