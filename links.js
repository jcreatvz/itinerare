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
  corElnidoFerry: [
    ["Coron to El Nido ferry schedule 2026, Montenegro (Pamasahe)", "https://pamasahe.com/routes/coron-el-nido-montenegro-shipping-schedule-fares"],
    ["El Nido and Coron ferry days and operators, 2026 (El Nido Map)", "https://elnidomap.com/en/guides/el-nido-to-coron-ferry/"],
    ["Coron to El Nido ferry guide 2026 (Hop With Ann)", "https://hopwithann.com/guides/coron-to-el-nido-ferry/"],
    ["Early departures and connections (In El Nido)", "https://www.inelnido.com/guides/coron-to-el-nido"],
    ["Jomalia schedule 2026 (2GO Bus and Ferries)", "https://2gobusandferries.com/jomalia-el-nido-coron-schedule-2026-updated-sailing-schedule-travel-guide/"],
    ["Ferries Coron to El Nido (12Go)", "https://12go.asia/en/ferry/coron/el-nido/"]],
  siaCoron: [
    ["Siargao to Coron flights, a connection through Cebu (Traveloka)", "https://www.traveloka.com/en-au/flight/route/Coron-Palawan-Siargao.USU.IAO"],
    ["Siargao to Busuanga: no direct flight, at least one stop (Flights.com)", "https://www.flights.com/lp/flights/iao/usu/siargao-to-busuanga"],
    ["Philippine Airlines, flights from Coron (Busuanga)", "https://flights.philippineairlines.com/en-ph/flights-from-coron-busuanga"],
    ["How to get to Siargao in 2026: flights and the Manila problem (Suroy)", "https://suroy.ph/how-to-get-to-siargao/"],
    ["PAL moving Coron and Siargao flights to Clark in March (Philstar)", "https://www.philstar.com/business/2026/02/05/2505737/pal-moving-coron-siargao-flights-clark-march"]],
  cebCoron: [
    ["Direct flights Cebu and Busuanga (Flight Connections)", "https://www.flightconnections.com/flights-from-usu-to-ceb"],
    ["Philippine Airlines, Cebu to Coron (Busuanga)", "https://flights.philippineairlines.com/en/flights-from-cebu-to-coron-busuanga"],
    ["Cebgo twice daily Cebu to Busuanga (SunStar)", "https://www.sunstar.com.ph/bacolod/business/cebu-pacific-begins-twice-daily-cebu-busuanga-flights"],
    ["Cebu Pacific", "https://www.cebupacificair.com/"]],
  elnidoAir: [
    ["El Nido (Lio) Airport: flights and transfers (El Nido Insights)", "https://elnidoinsights.com/el-nido-lio-airport/"],
    ["El Nido travel guide 2026: there is no Manila flight (Suroy)", "https://suroy.ph/el-nido-travel-guide/"],
    ["El Nido Airport (Wikipedia)", "https://en.wikipedia.org/wiki/El_Nido_Airport"],
    ["Cebu Pacific, which now sells the old AirSWIFT flights", "https://www.cebupacificair.com/"]],
  elnidoPps: [
    ["El Nido to Puerto Princesa Airport (12Go)", "https://12go.asia/en/travel/el-nido/puerto-princesa-airport/"],
    ["Vans from El Nido to Puerto Princesa (12Go)", "https://12go.asia/en/van/el-nido-hotel-transfer/puerto-princesa"],
    ["Shared or private transfers, El Nido and Puerto Princesa (Klook)", "https://www.klook.com/en-PH/activity/4183-city-transfers-for-ei-nido-and-puerto-princesa-palawan/"]],
  ppsManila: [
    ["Puerto Princesa to Manila flights (Trip.com)", "https://ca.trip.com/flights/puerto-princesa-to-manila/airfares-pps-mnl/"],
    ["Direct flights Puerto Princesa to Manila (FlightsFrom)", "https://www.flightsfrom.com/PPS-MNL"],
    ["Cebu Pacific", "https://www.cebupacificair.com/"], ["Philippine Airlines", "https://www.philippineairlines.com/"]],
  whyPps: [
    ["Manila to Coron: flights now go via Clark, since March 2026 (Robert Tramp)", "https://roberttramp.com/guides/how-to-get-to-coron-from-manila"],
    ["Manila to El Nido: direct flights ended (Traveloka)", "https://www.traveloka.com/en-ph/flight/route/Manila-El-Nido-Palawan.MNL.ENI"]],
  eva: [
    ["EVA Air at Manila airport: Terminal 1, counters and times (official)", "https://www.evaair.com/en-ph/fly-prepare/at-the-airport/worldwide-airports/?countryCode=MNL"],
    ["EVA Air check-in information (official)", "https://www.evaair.com/en-gb/fly-prepare/at-the-airport/check-in/check-in-information/default.html"]],
  sia1: [["Your top pick: Meraki loft room with pool access (dates set Feb 3 to 8)", "https://www.airbnb.ca/rooms/621474463342008420?adults=3&infants=1&check_in=2027-02-03&check_out=2027-02-08"]],
  sia2: [["Option B: Spacious Aircon Room (dates set Feb 3 to 8)", "https://www.airbnb.ca/rooms/639342695822065857?adults=3&infants=1&check_in=2027-02-03&check_out=2027-02-08"]],
  coronBoat: [
    ["Private boat with guide, example listing and prices (Expedia)", "https://www.expedia.com.my/ms/things-to-do/coron-private-boat-hire-with-bespoke-guided-tour.a48225268.activity-details"]],
  coronFlights: [
    ["Manila to Busuanga (Coron) flights (12Go)", "https://12go.asia/en/travel/manila/busuanga/"],
    ["Manila to Busuanga flights (Kupi)", "https://kupi.com/en/flights/from-manila/to-busuanga"],
    ["AirSWIFT to Busuanga (Trip.com)", "https://ph.trip.com/flights/airline-t6/airswift-airline-flight-to-usu"]],
  coronBook: [
    ["Island hopping in Coron, the complete 2026 guide (Travel Around the Philippines)", "https://travelaroundthephilippines.com/island-hopping-coron/"],
    ["Coron private boat tour: prices and routes (Philippines Travel Concierge)", "https://philippinestravelconcierge.com/palawan/coron/island-hopping/private-boat/"],
    ["Coron island hopping: 6 tours compared, fees, best times (Inside Phils)", "https://insidephils.com/coron/island-hopping/"],
    ["Coron island hopping guide 2026 (Travel with CMT)", "https://travelwithcmt.com/coron-island-hopping-guide/"]],
  elnidoBook: [
    ["El Nido island hopping tours A to D compared (In El Nido)", "https://www.inelnido.com/guides/el-nido-island-hopping"],
    ["El Nido island hopping cost 2026, complete price guide", "https://www.elnidohotelsranking.com/el-nido-island-hopping-cost-price-guide-2026/"],
    ["El Nido island hopping 2026: tours A, B, C and D (Isla Visit)", "https://islavisit.com/el-nido-island-hopping-tours/"],
    ["Island Hopping El Nido, tours and booking", "https://islandhoppingelnido.com/"]],
  zipline: [
    ["El Nido zipline, one-way ride and price (Expedia)", "https://www.expedia.com/things-to-do/el-nido-palawan-zipline-one-way.a50704349.activity-details"],
    ["El Nido Zipline, Palawan Zipline Adventure Inc (Wanderlog)", "https://wanderlog.com/place/details/1817069/elnido-zipline-palawan-zipline-adventure-inc"],
    ["Las Cabañas Beach zip line (Forever Vacation)", "https://forevervacation.com/el-nido/las-cabanas-beach-zip-line"],
    ["Marimegmeg (Las Cabañas) Beach (Lonely Planet)", "https://www.lonelyplanet.com/points-of-interest/maremegmeg-beach/1577988"]],
  scooter: [
    ["Rides R Us on Facebook (the page you found; message them for a quote)", "https://www.facebook.com/rides.r.us.2024/"],
    ["Siargao motorbike rental, example prices and delivery (Klook)", "https://www.klook.com/en-PH/activity/83890-siargao-motorbike-rental/"],
    ["Motorbike rental with delivery in General Luna (KKday)", "https://www.kkday.com/en-au/product/101391-siargao-motorbike-rental-delivery-within-general-luna-philippines"],
    ["Getting around Siargao: scooters and tricycles (resort guide)", "https://maridenresort.pages.dev/guides/transportation-guide"]],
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
  "Stay area: Cebu Business Park": [["Your Airbnb: Cozy Condo near IT Park (top pick, Jan 28 to 30)", "https://www.airbnb.ca/rooms/1463478510616785902?adults=3&infants=1&check_in=2027-01-28&check_out=2027-01-30"]].concat(stayLinks("Cebu-Business-Park--Cebu-City--Philippines", "Cebu Business Park, Cebu City", "2027-01-28", "2027-01-30", "Cebu City, Jan 28 to 30")),
  "Treehouse Valentine, Balamban": [["Airbnb: Treehouse Valentine 1", "https://www.airbnb.ca/rooms/1493440268060893355?adults=3&infants=1"]],
  "Stay: Bamboo Bungalow, Moalboal": [["Your Airbnb: Traditional Native Bamboo Bungalow, Guest favourite (dates Jan 30 to 31)", "https://www.airbnb.ca/rooms/1621386230790704532?adults=3&infants=1&check_in=2027-01-30&check_out=2027-01-31"]].concat(stayLinks("Moalboal--Cebu--Philippines", "Moalboal, Cebu", "2027-01-30", "2027-01-31", "Moalboal, Jan 30 to 31")),
  "Stay: Islandview Holiday Villas, Panglao": [["Your Airbnb: Islandview Holiday Villas, garden view (dates set Jan 31 to Feb 3)", "https://www.airbnb.ca/rooms/8431046?adults=3&infants=1&check_in=2027-01-31&check_out=2027-02-03"]].concat(stayLinks("Dumaluan--Panglao--Bohol--Philippines", "Dumaluan, Panglao, Bohol", "2027-01-31", "2027-02-03", "Dumaluan, Panglao, Jan 31 to Feb 3")),
  "Stay: Meraki Loft Room, General Luna": LK.sia1.concat(LK.sia2).concat(stayLinks("General-Luna--Siargao--Philippines", "General Luna, Siargao", "2027-02-03", "2027-02-08", "General Luna, Feb 3 to 8")),
  "Stay option B: Spacious Aircon Room, General Luna": LK.sia2.concat(LK.sia1),
  "Stay area: Mactan airport hotels": stayLinks("Lapu-Lapu-City--Cebu--Philippines", "Mactan-Cebu International Airport", "2027-02-08", "2027-02-09", "near Cebu airport, Feb 8 to 9"),
  "Stay area: Corong-Corong": stayLinks("Corong-Corong--El-Nido--Palawan--Philippines", "Corong-Corong, El Nido, Palawan", "2027-02-12", "2027-02-15", "Corong-Corong, Feb 12 to 15"),
  "Stay area: Manila, Mall of Asia area": stayLinks("Pasay--Metro-Manila--Philippines", "Mall of Asia, Pasay, Manila", "2027-02-15", "2027-02-20", "near Mall of Asia, Feb 15 to 20"),
  "Stay area: Coron town": stayLinks("Coron--Palawan--Philippines", "Coron, Palawan", "2027-02-09", "2027-02-12", "Coron, Feb 9 to 12").concat(stayLinks("Coron--Palawan--Philippines", "Coron, Palawan", "2027-02-08", "2027-02-12", "Coron, Feb 8 to 12 (only if you fly through on Feb 8)")),
  "Kawasan Falls": LK.kawasanCheck.concat(LK.kawasanInfo),
  "Panagsama Beach, Moalboal": LK.sardine,
  "Moalboal White Beach": LK.moalBeaches,
  "Quartel Beach, Oslob": LK.apekop.concat(LK.oslobGuides),
  "Momo Beach, Panglao": LK.apekop.slice(0, 3).concat(LK.oslobGuides),
  "Cebu Pier 1": LK.cebToBohol.concat(LK.bohToCeb.slice(1, 2)),
  "Tagbilaran Port": LK.bohToCeb,
  "Mactan-Cebu Airport": LK.cebSiargao.concat(LK.cebCoron.slice(0, 2)),
  "Siargao Airport": LK.cebSiargao,
  "Balicasag Island": LK.balicasag,
  "Taktak Falls": LK.taktak,
  "El Nido Airport": LK.elnidoAir.concat(LK.cebElNido.slice(2, 3)),
  "El Nido Port": LK.corElnidoFerry,
  "Puerto Princesa Airport": LK.elnidoPps.concat(LK.ppsManila).concat(LK.whyPps),
  "NAIA Airport": LK.eva.concat(LK.ppsManila.slice(0, 2)).concat(LK.whyPps.slice(0, 1)),
  "Coron Port": LK.corElnidoFerry.concat(LK.coronBoat),
  "Busuanga Airport": LK.cebCoron.concat(LK.whyPps.slice(0, 1)),
  "Kayangan Lake": LK.coronBook,
  "Big Lagoon": LK.elnidoBook,
  "Las Cabañas Beach": LK.zipline,
  "Marimegmeg Beach": LK.zipline.slice(3),
  "El Nido Zipline (Las Cabañas)": LK.zipline,
  "Lusno Falls": [["Lusno Falls guide (Journeyera)", "https://www.journeyera.com/lusno-falls-cebu/"], ["Lusno Falls, Ronda (Cebu Daily News)", "https://cebudailynews.inquirer.net/?p=369127"], ["Why Mt Sinai and Lusno Falls are worth the drive (Sugbo)", "https://sugbo.ph/?p=121839"]],
  "Casino Peak": [["Casino Peak hike guide (Journeyera)", "https://www.journeyera.com/casino-peak-hike-lugsangan/"], ["Casino Peak ultimate guide (Jonny Melon)", "https://www.jonnymelon.com/casino-peak-cebu/"], ["Finding freedom on Casino Peak (Sugbo)", "https://sugbo.ph/?p=120786"]]
};
window.ROUTE_LINKS = {
  "boat-osl-boh": LK.apekop.concat(LK.oslobGuides),
  "moal-oslob": LK.oslobGuides.slice(2),
  "boat-boh-ceb": LK.bohToCeb,
  "air-ceb-iao": LK.cebSiargao,
  "air-ceb-usu": LK.cebCoron,
  "boat-cor-eln": LK.corElnidoFerry,
  "boat-coron": LK.coronBoat.concat(LK.coronBook),
  "boat-tour-a": LK.elnidoBook,
  "eln-cabanas": LK.zipline,
  "eln-pps": LK.elnidoPps,
  "air-pps-mnl": LK.ppsManila.concat(LK.whyPps),
  "ceb-kawasan": LK.kawasanCheck.concat(LK.kawasanInfo)
};
