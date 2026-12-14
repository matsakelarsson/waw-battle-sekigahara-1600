[out:json][timeout:180];
// Named places and sites, Sekigahara 35.29-35.41 N, 136.40-136.60 E (the view,
// the relief margin, Tarui and Nangū to the east and Makita to the south):
// camp-site markers (陣跡), monuments and memorials, head mounds (首塚), the
// Fuwa barrier site, temples and shrines, settlements, peaks and hills.
(
  node["place"](35.29,136.40,35.41,136.60);
  nwr["natural"~"^(peak|hill|ridge|valley|saddle|cliff)$"](35.29,136.40,35.41,136.60);
  nwr["historic"](35.29,136.40,35.41,136.60);
  nwr["heritage"](35.29,136.40,35.41,136.60);
  nwr["memorial"](35.29,136.40,35.41,136.60);
  nwr["tourism"~"^(attraction|viewpoint|museum|artwork|information)$"]["name"](35.29,136.40,35.41,136.60);
  nwr["amenity"="place_of_worship"](35.29,136.40,35.41,136.60);
  nwr["name"~"陣|首塚|決戦|古戦場|不破|関跡|墓|碑|狼煙|床几|開戦|史跡|関ヶ原|関ケ原|中山道|北国|伊勢|牧田|山中|松尾|藤下|玉|小池|野上|栗原|垂井|南宮|桃配|笹尾|天満|岡山|丸山|大谷|島津|石田|小西|宇喜多|小早川|吉川|毛利|長宗我部|安国寺|福島|黒田|藤堂|井伊|本多|徳川|家康"](35.29,136.40,35.41,136.60);
);
out geom;
