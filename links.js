// Links for planning and booking, shown under each card as "Links (n)". Each link is [label, url].
// LK holds reusable sets. PIN_LINKS are shown on a place everywhere it appears. ROUTE_LINKS show when a route is selected.
// All of these were found during planning. Prices and times change, so check them before you rely on them.
window.LK = {
  etravel: [["eTravel, the Philippines arrival form (official)", "https://etravel.gov.ph/"]],
  airlines: [["Cebu Pacific", "https://www.cebupacificair.com/"], ["Philippine Airlines", "https://www.philippineairlines.com/"], ["AirSWIFT", "https://www.airswift.com/"]],
  kawasanCheck: [
    ["Badian tourism page on Facebook (search, for today's advisories)", "https://www.facebook.com/search/top?q=Breathtaking%20Badian"],
    ["Badian says the falls are safe and open (SunStar)", "https://www.sunstar.com.ph/cebu/badian-assures-public-kawasan-falls-remains-safe-after-cobra-sightings"],
    ["Closures and canyoneering suspensions, timeline (Locotabi)", "https://locotabi.jp/specials/cebu/kawasan-falls/"]],
  kawasanInfo: [
    ["Kawasan Falls 2026 guide: fees, tips, how to get there", "https://www.tunextravels.com/kawasan-falls-guide-2026-price-tips-how-to-get-there/"],
    ["Kawasan Falls guide (We Seek Travel)", "https://www.weseektravel.com/kawasan-falls-cebu/"]],
  sardine: [
    ["Moalboal sardine run (Lonely Planet)", "https://www.lonelyplanet.com/articles/sardine-run-moalboal-philippines"],
    ["Sardine run, where and when (Klook)", "https://www.klook.com/en-PH/blog/sardine-run-cebu/"],
    ["What to do in Moalboal (town tourism office)", "https://moalboalcebu.gov.ph/what-to-do/"]],
  moalBeaches: [
    ["Moalboal beaches compared (Klook)", "https://www.klook.com/en-PH/blog/moalboal-beaches/"],
    ["What to do in Moalboal (town tourism office)", "https://moalboalcebu.gov.ph/what-to-do/"]],
  apekop: [
    ["Apekop Travel official site (schedule and trip advisories)", "https://apekoptravel.com/"],
    ["Call Apekop: 0917 880 1464", "tel:+639178801464"],
    ["Call Apekop: 0991 087 3589", "tel:+639910873589"],
    ["Apekop Travel on Facebook (search)", "https://www.facebook.com/search/top?q=Apekop%20Travel"],
    ["Book on 12Go", "https://12go.asia/en/travel/oslob/bohol/"],
    ["Book on Bookaway", "https://www.bookaway.com/suppliers/apekop-travel"]],
  oslobGuides: [
    ["Oslob to Panglao ferry: schedule and fare guide (Cebu Insider)", "https://cebuinsider.com/oslob-to-panglao-bohol-ferry-schedule/"],
    ["Apekop schedule and fares (Pamasahe)", "https://pamasahe.com/routes/oslob-panglao-apekoptravel-schedule-fares"],
    ["How to get from Moalboal to Bohol, all routes (Philippine Travels)", "https://philippinetravels.ph/moalboal-to-bohol/"]],
  cebToBohol: [
    ["OceanJet Cebu to Tagbilaran: schedule and fares (Pamasahe)", "https://pamasahe.com/routes/cebu-tagbilaran-oceanjet-schedule-fares"],
    ["Book Cebu to Bohol ferries (Bookaway)", "https://www.bookaway.com/s/philippines/cebu-to-bohol"],
    ["Cebu to Bohol ferry rates and schedule (Out of Town Blog)", "https://outoftownblog.com/cebu-to-bohol-ferry-rates-and-schedule/"]],
  bohToCeb: [
    ["OceanJet Tagbilaran to Cebu: schedule and fares (Pamasahe)", "https://pamasahe.com/routes/cebu-tagbilaran-oceanjet-schedule-fares"],
    ["Book Bohol to Cebu ferries (Bookaway)", "https://www.bookaway.com/s/philippines/bohol-to-cebu"],
    ["Tagbilaran and Cebu ferries (Ferryscanner)", "https://www.ferryscanner.com/en/ferry-routes/ferry-tagbilaran-port-bohol-island-cebu-island-all-ports"]],
  cebSiargao: [
    ["Philippine Airlines, Cebu to Siargao", "https://flights.philippineairlines.com/en/flights-from-cebu-to-siargao"],
    ["Cebu to Siargao flight schedule coverage (Roame)", "https://roame.travel/flightmap/CEB/IAO"],
    ["Cebu Pacific", "https://www.cebupacificair.com/"]],
  cebElNido: [
    ["AirSWIFT daily Cebu to El Nido flight (SunStar)", "https://www.sunstar.com.ph/more-articles/airswift-starts-daily-cebu-el-nido-flight"],
    ["Cebu Pacific daily Cebu to El Nido flights (Manila Bulletin)", "https://mb.com.ph/2025/08/27/how-to-fly-to-el-nido-from-cebu"],
    ["Direct flights Cebu to El Nido (Flight Connections)", "https://www.flightconnections.com/flights-from-ceb-to-eni"],
    ["Siargao to El Nido: all the ways (Rome2Rio)", "https://www.rome2rio.com/s/Siargao-Island/Nacpan"]],
  elnidoCoron: [
    ["El Nido to Coron ferries (12Go)", "https://12go.asia/en/ferry/el-nido/coron/"]],
  coronBoat: [
    ["Private boat with guide, example listing and prices (Expedia)", "https://www.expedia.com.my/ms/things-to-do/coron-private-boat-hire-with-bespoke-guided-tour.a48225268.activity-details"]],
  coronFlights: [
    ["Manila to Busuanga (Coron) flights (12Go)", "https://12go.asia/en/travel/manila/busuanga/"],
    ["Manila to Busuanga flights (Kupi)", "https://kupi.com/en/flights/from-manila/to-busuanga"],
    ["AirSWIFT to Busuanga (Trip.com)", "https://ph.trip.com/flights/airline-t6/airswift-airline-flight-to-usu"]],
  taktak: [
    ["Taktak Falls guide (We Seek Travel)", "https://www.weseektravel.com/taktak-falls-siaragao/"],
    ["Taktak Falls, Siargao's hidden stop (Vismin)", "https://vismin.ph/2026/taktak-falls-siargaos-hidden-stop-in-santa-monica"]],
  balicasag: [
    ["Balicasag and Virgin Island guide (Journeyera)", "https://journeyera.com/balicasag-island-virgin-island-bohol/"],
    ["Is Balicasag snorkeling worth it? (GetBoat)", "https://blog.getboat.com/balicasag-island-snorkeling-is-it-worth-it-a-practical-guide"]]
};
var LK = window.LK;
// Search links for a place to stay. They open Airbnb and Booking.com with your dates and guests filled in (3 adults, 1 infant).
function stayLinks(airbnbSlug, bookingName, ci, co, label) {
  return [
    ["Search Airbnb: " + label, "https://www.airbnb.ca/s/" + airbnbSlug + "/homes?adults=3&infants=1&checkin=" + ci + "&checkout=" + co],
    ["Search Booking.com: " + label, "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(bookingName) + "&checkin=" + ci + "&checkout=" + co + "&group_adults=3&group_children=1&age=1&no_rooms=1"]
  ];
}
window.PIN_LINKS = {
  "Stay area: Cebu Business Park": stayLinks("Cebu-Business-Park--Cebu-City--Philippines", "Cebu Business Park, Cebu City", "2027-01-28", "2027-01-30", "Cebu City, Jan 28 to 30"),
  "Stay: Bamboo Bungalow, Moalboal": [["Your Airbnb: Traditional Native Bamboo Bungalow, Guest favourite (dates Jan 30 to 31)", "https://www.airbnb.ca/rooms/1621386230790704532?adults=3&infants=1&check_in=2027-01-30&check_out=2027-01-31"]].concat(stayLinks("Moalboal--Cebu--Philippines", "Moalboal, Cebu", "2027-01-30", "2027-01-31", "Moalboal, Jan 30 to 31")),
  "Stay: Islandview Holiday Villas, Panglao": [["Your Airbnb: Islandview Holiday Villas, garden view (dates set Jan 31 to Feb 3)", "https://www.airbnb.ca/rooms/8431046?adults=3&infants=1&check_in=2027-01-31&check_out=2027-02-03"]].concat(stayLinks("Dumaluan--Panglao--Bohol--Philippines", "Dumaluan, Panglao, Bohol", "2027-01-31", "2027-02-03", "Dumaluan, Panglao, Jan 31 to Feb 3")),
  "Stay area: General Luna": stayLinks("General-Luna--Siargao--Philippines", "General Luna, Siargao", "2027-02-03", "2027-02-08", "General Luna, Feb 3 to 8"),
  "Stay area: Mactan airport hotels": stayLinks("Lapu-Lapu-City--Cebu--Philippines", "Mactan-Cebu International Airport", "2027-02-08", "2027-02-09", "near Cebu airport, Feb 8 to 9"),
  "Stay area: Corong-Corong": stayLinks("Corong-Corong--El-Nido--Palawan--Philippines", "Corong-Corong, El Nido, Palawan", "2027-02-09", "2027-02-13", "Corong-Corong, Feb 9 to 13"),
  "Stay area: Coron town": stayLinks("Coron--Palawan--Philippines", "Coron, Palawan", "2027-02-13", "2027-02-16", "Coron, Feb 13 to 16"),
  "Kawasan Falls": LK.kawasanCheck.concat(LK.kawasanInfo),
  "Panagsama Beach, Moalboal": LK.sardine,
  "Moalboal White Beach": LK.moalBeaches,
  "Quartel Beach, Oslob": LK.apekop.concat(LK.oslobGuides),
  "Momo Beach, Panglao": LK.apekop.slice(0, 3).concat(LK.oslobGuides),
  "Cebu Pier 1": LK.cebToBohol.concat(LK.bohToCeb.slice(1, 2)),
  "Tagbilaran Port": LK.bohToCeb,
  "Mactan-Cebu Airport": LK.cebSiargao.concat(LK.cebElNido.slice(0, 2)),
  "Siargao Airport": LK.cebSiargao,
  "Balicasag Island": LK.balicasag,
  "Taktak Falls": LK.taktak,
  "El Nido Airport": LK.cebElNido,
  "El Nido Port": LK.elnidoCoron,
  "Coron Port": LK.elnidoCoron.concat(LK.coronBoat),
  "Busuanga Airport": LK.coronFlights,
  "Lusno Falls": [["Lusno Falls guide (Journeyera)", "https://www.journeyera.com/lusno-falls-cebu/"], ["Lusno Falls, Ronda (Cebu Daily News)", "https://cebudailynews.inquirer.net/?p=369127"], ["Why Mt Sinai and Lusno Falls are worth the drive (Sugbo)", "https://sugbo.ph/?p=121839"]],
  "Casino Peak": [["Casino Peak hike guide (Journeyera)", "https://www.journeyera.com/casino-peak-hike-lugsangan/"], ["Casino Peak ultimate guide (Jonny Melon)", "https://www.jonnymelon.com/casino-peak-cebu/"], ["Finding freedom on Casino Peak (Sugbo)", "https://sugbo.ph/?p=120786"]]
};
window.ROUTE_LINKS = {
  "boat-osl-boh": LK.apekop.concat(LK.oslobGuides),
  "moal-oslob": LK.oslobGuides.slice(2),
  "boat-boh-ceb": LK.bohToCeb,
  "air-ceb-iao": LK.cebSiargao,
  "air-ceb-eni": LK.cebElNido,
  "boat-eln-cor": LK.elnidoCoron,
  "boat-coron": LK.coronBoat,
  "air-usu-mnl": LK.coronFlights,
  "ceb-kawasan": LK.kawasanCheck.concat(LK.kawasanInfo),
  "sia-taktak": LK.taktak
};
