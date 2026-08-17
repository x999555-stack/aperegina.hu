#!/usr/bin/env bash
set -euo pipefail

root_dir="$(cd "$(dirname "$0")/.." && pwd)"
output_dir="$root_dir/public/wines/all"
download_dir="$root_dir/.wine-image-downloads"
mkdir -p "$output_dir" "$download_dir"

make_jpeg() {
  local input="$1"
  local slug="$2"
  local output="$output_dir/$slug.jpg"
  convert "$input" -auto-orient -trim +repage -resize '900x1200>' -background '#f7f3e8' -alpha background -alpha off -colorspace sRGB -sampling-factor 4:4:4 -interlace Plane -strip -quality 94 "$output"
  convert "$input" -auto-orient -alpha on -fuzz 12% -transparent white -trim +repage -rotate 90 -resize '240x64>' -gravity center -background '#101a3f' -extent 240x64 -alpha remove -alpha off -colorspace sRGB -sampling-factor 4:4:4 -interlace Plane -strip -quality 94 "$output_dir/$slug-horizontal.jpg"
}

make_jpeg "$root_dir/public/wines/etyeki-kuria-irsai-oliver.webp" "etyeki-kuria-irsai-oliver"
make_jpeg "$root_dir/public/wines/kristinus-oliver.jpg" "kristinus-oliver"
make_jpeg "$root_dir/public/wines/bolyki-kiralyleanyka.webp" "bolyki-kiralyleanyka"
make_jpeg "$root_dir/public/wines/bela-es-bandi-pinot-gris.webp" "bela-es-bandi-pinot-gris"

sources=(
  'kreinbacher-nagy-somloi-harslevelu|https://images.squarespace-cdn.com/content/v1/63ec91db9818e8586468eb6a/415a619b-fd58-47c4-8626-b0ab8122a355/Harslevelu_2024_weblap%2BLOW.jpg'
  'grof-degenfeld-furmint-bio|https://shop.grofdegenfeld.com/cdn/shop/files/2023BioFurmint_1500x.png?v=1711459727'
  'pannonhalmi-foapatsag-prior-rajnai-rizling|https://www.mralkohol.hu/img/26090/1030595/Pannonhalmi_Prior_Feher_Rajnai_Rizling.webp'
  'dobosi-pinceszet-juhfark-bio|https://dobosi.com/cdn/shop/files/2024-BioJuhfark-DSCF4024_resize_1200x1200.png?v=1751354043'
  'tuzko-birtok-gruner-veltliner|https://static.vinovino.am/origin/products/2062/3317.png'
  'figula-soskut-olaszrizling|https://www.szomjasfutar.hu/img/92969/5997508502509/5997508502509.jpg'
  'laposa-apukam-vilaga|https://www.angyalborkereskedes.hu/img/90345/w0074/w0074.jpg'
  'pannonhalmi-foapatsag-sauvignon-blanc|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/21462.jpg.webp?lastmod=1667572385.1769524135'
  'szaszi-keknyelu-bio|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/28394.jpg'
  'kreinbacher-oreg-tokek-bora|https://images.squarespace-cdn.com/content/v1/63ec91db9818e8586468eb6a/c3a78c8c-60b5-43c7-8c2a-8b509518d960/1_otb_web_high.jpg'
  'konyari-loliense-white|https://chefmarket.hu/public/upload/product_image/66464/66464457/38277/bor-feher-loliense-2024-14-drs-075l.png'
  'st-andrea-boldogsagos|https://thewinekey.com.sg/cdn/shop/files/Boldogsagos2023_1200x1200.png?v=1767816622'
  'grof-buttler-superior-chardonnay|https://pood.liviko.ee/images/thumbs/000/0007883_5990088519479_625.jpeg'
  'thummerer-chardonnay-battonage|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/26975.jpg.webp?lastmod=1727971712.1769524135'
  'patzay-premium-rose|https://villapatzay.cdn.shoprenter.hu/custom/villapatzay/image/data/product/patzay-pinot-noire-rose.jpg.webp?lastmod=1726656345.1767777975'
  'a-gere-rose-cuvee|https://idrinks.cdn.shoprenter.hu/custom/idrinks/image/data/product/Bor/Gere/idrinks-gere-attila-rose-2024.webp?lastmod=1732860641.1767191236'
  'pannonhalmi-foapatsag-tricollis-rose|https://www.vinimp.sk/fotky45010/fotos/_vyr_52_Borok-Web-TR-roze.jpg'
  'kristinus-roka-bio|https://www.wina.pl/img/p/5/4/2/8/5428.jpg'
  'sauska-siller|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/28491.jpg'
  'a-gere-portugieser|https://www.spiritall.hu/img/92337/5998842200014/440x440%2Cr/5998842200014.jpg?time=1733331120'
  'takler-orokseg|https://brandvibeshu.cdn.shoprenter.hu/custom/brandvibeshu/image/cache/w900h900wt1q100/product/ITAL/Magyar_bor/N_0002305.png?lastmod=0.1761746821'
  'ikon-evangelista|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/22541.jpg?lastmod=1673807719.1655978554'
  'heimann-merlot|https://matchthewine.com/cdn/shop/files/Heimann-Merlot_1100x.png?v=1740154319'
  'pannonhalmi-foapatsag-pinot-noir|https://whiskynet.cdn.shoprenter.hu/custom/whiskynet/image/data/product/P10745_1.jpg.webp?lastmod=1746522339.1758178431'
  'st-andrea-csakegyszoval|https://idrinks.cdn.shoprenter.hu/custom/idrinks/image/data/product/Bor/Hazai_borok/idrinks-st-andrea-csak-egy-szoval-pinot-noir.jpg.webp?lastmod=1709549779.1767191236'
  'sauska-cabernet-sauvignon|https://sauska.cdn.shoprenter.hu/custom/sauska/image/cache/w1750h2740wt1q100/product/P5577_1.jpg.webp?lastmod=1759399857.1772631007'
  'kiss-gabor-signal|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/26310.jpg.webp?lastmod=1718121323.1769524135'
  'meszaros-grandiozus-malbec|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/29597.jpg'
  'konyari-loliense-red|https://www.veressborfehervar.hu/albabor/feltolt/termek/kep/n_459949_1.jpg'
  'bock-ermitage|https://boundbywine.com/cdn/shop/products/BockErmitageCuvee.png?v=1740119162'
  'balla-geza-sziklabor-feketeleanyka|https://borvalogatas1.cdn.shoprenter.hu/custom/borvalogatas1/image/cache/w667h1000wt1q100/product/Balla%20G%C3%A9za/szikla/bg_fl_szikla.png.webp?lastmod=1763394825.1582213581'
  'ikon-fekete-tulipan|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w955h500/product/14258.jpg.webp?lastmod=1699610486.1739368412'
  'gal-tibor-egri-bikaver-superior|https://sklep-wina.pl/pol_pl_Gal-Tibor-Sikhegy-Egri-Bikaver-Grand-Superior-2977_1.jpg'
  'lajver-kadarka|https://www.bestofhungary.co.uk/cdn/shop/files/Lajver-Szekszardi-Kadarka.jpg?v=1749578255&width=1214'
  'bottega-pinot-grigio|https://mercadodevinos.mx/cdn/shop/products/bottegaPGeditada.png?v=1582308639'
  'terrecarsiche-classici-verdeca-valle-ditria|https://www.grapedistrict.nl/media/5e/d7/f5/1701343317/wijnfles-terrecarsiche-verdeca.png'
  'santa-cristina-campogrande-orvieto-classico|https://www.willowpark.net/cdn/shop/files/117995SantaCristinaCampograndeOrvietoClassico.png?v=1755452798'
  'alessandro-di-camporeale-kaid-sauvignon-blanc-bio|https://www.frescodivigna.com/5931-large_default/alessandro-di-camporeale-kaid-sauvignon-blanc-2024.jpg'
  'antinori-villa-antinori-bianco|https://cdn.veluga.kr/files/supplier/115/drinks/64._%E1%84%8C%E1%85%AE%E1%84%8B%E1%85%A1%E1%84%8B%E1%85%A7%E1%86%BC%E1%84%8B%E1%85%A6%E1%84%91%E1%85%B3%E1%84%87%E1%85%B5%E1%84%8A%E1%85%B5_%E1%84%87%E1%85%B5%E1%86%AF%E1%84%85%E1%85%A1_%E1%84%8B%E1%85%A1%E1%86%AB%E1%84%90%E1%85%B5%E1%84%82%E1%85%A9%E1%84%85%E1%85%B5_%E1%84%87%E1%85%B5%E1%84%8B%E1%85%A1%E1%86%BC%E1%84%8F%E1%85%A9.png'
  'tormaresca-chardonnay|https://www.saq.com/media/catalog/product/1/3/13360321-1_1578534627.png?fit=bounds&quality=80'
  'antinori-castello-della-sala-san-giovanni-della-sala|https://www.blasarfwyd.com/images/product/l/11146880%20-%20Orvieto%20Classico%20San%20Giovanni%2C%20Castello%20della%20Sala.jpg?t=1697551039'
  'tormaresca-calafuria-rose|https://images.tcdn.com.br/img/img_prod/499027/tormaresca_calafuria_rose_negroamaro_igt_2022_4979_1_c8fb344e37e13bb1d12780ab22912979.png'
  'terrecarsiche-classici-rosato-murgia|https://images.vivino.com/thumbs/Z0gHpnMbQZWKNFDRWuMeiQ_pb_600x600.png'
  'terrecarsiche-classici-primitivo|https://terrecarsiche.it/pub/media/wysiwyg/ImmaginiProdotto/AltaRisoluzione/terrecarsiche_foto_bottiglia_primitivo.png'
  'tormaresca-torcicoda-primitivo|https://zyn.ca/cdn/shop/files/761422_5000x.jpg?v=1743800319'
  'antinori-peppoli-chianti-classico|https://hic-winemerchants.com/cdn/shop/products/PeppoliBottle.jpg?v=1603711661&width=1024'
  'alessandro-di-camporeale-donnata-bio|https://www.terramadre.it/1113-large_default/donnata-nero-davola-alessandro-di-camporeale.jpg'
  'bottega-barolo|https://www.bottegaspa.com/wp-content/uploads/2021/10/V83621075_BAROLO-DOCG-CDS-CL75_TB_LR.png'
  'bottega-cabernet-sauvignon|https://www.matthewclarklive.com/netalogue/zoom/00036066.jpg'
  'antinori-villa-antinori-rosso|https://applejack.com/site/images/Antinori-Villa-Antinori-Rosso-750-ml_1.png'
  'santa-cristina-le-maestrelle|https://spades.com.mt/cdn/shop/files/85C526CB-C842-4045-8A5B-CB9151FBD3C9.png?v=1724188422'
  'castello-di-verrazzano-toscana-rosso-bio|https://www.palmbay.com/images/caErrIqXNnfH46z_1_81gX4dlq4%3D/7214/original/rosso-di-verrazzano-750ml-image_hero.png'
  'fanti-santantimo-rosso-bio|https://borstudio.cdn.shoprenter.hu/custom/borstudio/image/cache/w525h475wt1/olasz-bor-fanti-boraszat/14070_fanti_sant_antimo_rosso_doc_2018.jpg.webp?lastmod=1720445889.1762008751'
  'poliziano-rosso-di-montepulciano|https://www.thewinecollective.com.au/cdn/shop/files/ITM554745-2024-poliziano-rosso-di-montepulciano.webp?v=1765843481&width=1024'
  'etyeki-kuria-plane-frizzante-white|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/14299.jpg?lastmod=1583922946.1590396820'
  'a-gere-rose-frici-gyongyozobor|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/29418.jpg'
  'bottega-millesimato-spumante-brut|https://www.bottegaspa.com/wp-content/uploads/2018/02/V23050075_BOTTEGA-BRUT-MILLESIMATO-SPUMANTE.jpg'
  'furlan-prosecco-superiore|https://www.justperfectwines.co.uk/cdn/shop/products/FurlanProseccoSupExtraBrutx1v2copy_2048x.jpg?v=1669832653'
  'martini-asti|https://theliquorbarn.com/cdn/shop/files/Martini_RossiAstiSpumante.webp?v=1754952150&width=1214'
  'kvassinger-buvos-kesoi-szuret|https://winelovers.cdn.shoprenter.hu/custom/winelovers/image/cache/w900h900wt1/product/29299.jpg'
  'oremus-szamorodni|https://c.cdnmp.net/877205478/p/l/8/oremus-szamorodni-0-75l~39188.jpg'
  'toth-zoltan-tokaji-aszu-3-puttonyos|https://italpark.cdn.shoprenter.hu/custom/italpark/image/data/product/bor/tothzoltan/toth-zoltan-tokaji-aszu-3-puttonyos-2016-bor-italrendeles-italpark.jpg.webp?lastmod=1712645987.1760078418'
  'grof-degenfeld-tokaji-aszu-6-puttonyos|https://www.bestofhungary.co.uk/cdn/shop/products/Grof-Degenfeld-Tokaji-Aszu-6-Puttonyos.jpg?v=1777103058&width=1214'
)

for entry in "${sources[@]}"; do
  slug="${entry%%|*}"
  url="${entry#*|}"
  download="$download_dir/$slug"
  if [[ -s "$output_dir/$slug.jpg" && -s "$output_dir/$slug-horizontal.jpg" ]]; then
    echo "Skipping $slug (already converted)"
    continue
  fi
  if [[ ! -s "$download" ]]; then
    echo "Downloading $slug"
    curl --location --fail --silent --show-error --retry 2 --connect-timeout 15 --max-time 60 "$url" --output "$download"
  fi
  make_jpeg "$download" "$slug"
done

# These two official product photos are diagonal on a light-grey background,
# so their list thumbnails need a dedicated crop and rotation.
for slug in kreinbacher-nagy-somloi-harslevelu kreinbacher-oreg-tokek-bora; do
  convert "$download_dir/$slug" -auto-orient -alpha on -fuzz 18% -transparent '#e1e1e1' -trim +repage -background none -rotate 45 -trim +repage -resize '240x58>' -gravity center -background '#101a3f' -extent 240x64 -alpha remove -alpha off -colorspace sRGB -sampling-factor 4:4:4 -interlace Plane -strip -quality 94 "$output_dir/$slug-horizontal.jpg"
done

echo "Created $(find "$output_dir" -maxdepth 1 -name '*.jpg' | wc -l | tr -d ' ') JPEG assets."
