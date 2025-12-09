// Mock data for NHS Service Locator
// Each service contains: name, type, address, contact, latitude, longitude

export const mockServices = [
  // GP Services (10+)
  {
    id: 1,
    name: "Central London Medical Practice",
    type: "GP",
    address: "123 High Street, London, SW1A 1AA",
    contact: "020 7123 4567",
    latitude: 51.5074,
    longitude: 0.1278
  },
  {
    id: 2,
    name: "Westminster Health Centre",
    type: "GP",
    address: "45 Victoria Street, London, SW1E 6QT",
    contact: "020 7222 1234",
    latitude: 51.4950,
    longitude: 0.1350
  },
  {
    id: 3,
    name: "Thames Medical Practice",
    type: "GP",
    address: "78 Embankment Road, London, SE1 7RT",
    contact: "020 7401 2345",
    latitude: 51.5078,
    longitude: 0.1200
  },
  {
    id: 4,
    name: "City Health Clinic",
    type: "GP",
    address: "12 Fleet Street, London, EC4Y 1AA",
    contact: "020 7353 4567",
    latitude: 51.5136,
    longitude: 0.1100
  },
  {
    id: 5,
    name: "Covent Garden Surgery",
    type: "GP",
    address: "56 Long Acre, London, WC2E 9JT",
    contact: "020 7836 7890",
    latitude: 51.5125,
    longitude: 0.1230
  },
  {
    id: 6,
    name: "Soho Medical Centre",
    type: "GP",
    address: "34 Old Compton Street, London, W1D 4TP",
    contact: "020 7437 2345",
    latitude: 51.5130,
    longitude: 0.1320
  },
  {
    id: 7,
    name: "Regent's Park Health Practice",
    type: "GP",
    address: "89 Marylebone High Street, London, W1U 4RX",
    contact: "020 7486 3456",
    latitude: 51.5200,
    longitude: 0.1500
  },
  {
    id: 8,
    name: "Kings Cross Medical",
    type: "GP",
    address: "23 Euston Road, London, NW1 2SD",
    contact: "020 7387 4567",
    latitude: 51.5300,
    longitude: 0.1230
  },
  {
    id: 9,
    name: "Camden Health Centre",
    type: "GP",
    address: "67 Camden High Street, London, NW1 7JE",
    contact: "020 7387 5678",
    latitude: 51.5400,
    longitude: 0.1300
  },
  {
    id: 10,
    name: "Islington Medical Practice",
    type: "GP",
    address: "45 Upper Street, London, N1 0PN",
    contact: "020 7359 6789",
    latitude: 51.5350,
    longitude: 0.1050
  },
  {
    id: 11,
    name: "Hackney Health Clinic",
    type: "GP",
    address: "12 Mare Street, London, E8 4RT",
    contact: "020 8525 7890",
    latitude: 51.5450,
    longitude: 0.0550
  },
  {
    id: 12,
    name: "Tower Bridge Medical",
    type: "GP",
    address: "89 Tower Bridge Road, London, SE1 3TW",
    contact: "020 7403 8901",
    latitude: 51.5045,
    longitude: 0.0750
  },
  
  // School/Nursery Services (10+)
  {
    id: 13,
    name: "Westminster Primary School",
    type: "School/Nursery",
    address: "45 Dean Street, London, W1D 5DQ",
    contact: "020 7437 1234",
    latitude: 51.5120,
    longitude: 0.1330
  },
  {
    id: 14,
    name: "Little Stars Nursery",
    type: "School/Nursery",
    address: "23 Oxford Street, London, W1D 2BS",
    contact: "020 7636 2345",
    latitude: 51.5150,
    longitude: 0.1410
  },
  {
    id: 15,
    name: "Thames Valley School",
    type: "School/Nursery",
    address: "67 Southwark Street, London, SE1 1UN",
    contact: "020 7403 3456",
    latitude: 51.5050,
    longitude: 0.0900
  },
  {
    id: 16,
    name: "City Academy",
    type: "School/Nursery",
    address: "34 Moorgate, London, EC2R 6DA",
    contact: "020 7600 4567",
    latitude: 51.5180,
    longitude: 0.0880
  },
  {
    id: 17,
    name: "Happy Kids Nursery",
    type: "School/Nursery",
    address: "12 Covent Garden, London, WC2E 8RF",
    contact: "020 7836 5678",
    latitude: 51.5115,
    longitude: 0.1235
  },
  {
    id: 18,
    name: "Regent's Park School",
    type: "School/Nursery",
    address: "89 Baker Street, London, W1U 6RJ",
    contact: "020 7486 6789",
    latitude: 51.5220,
    longitude: 0.1550
  },
  {
    id: 19,
    name: "Camden Primary School",
    type: "School/Nursery",
    address: "45 Camden Road, London, NW1 9DP",
    contact: "020 7387 7890",
    latitude: 51.5420,
    longitude: 0.1280
  },
  {
    id: 20,
    name: "Bright Start Nursery",
    type: "School/Nursery",
    address: "23 Islington High Street, London, N1 9LH",
    contact: "020 7359 8901",
    latitude: 51.5360,
    longitude: 0.1060
  },
  {
    id: 21,
    name: "Kings Cross Academy",
    type: "School/Nursery",
    address: "56 York Way, London, N1 9AB",
    contact: "020 7278 9012",
    latitude: 51.5320,
    longitude: 0.1220
  },
  {
    id: 22,
    name: "Greenwich School",
    type: "School/Nursery",
    address: "78 Greenwich High Road, London, SE10 8JA",
    contact: "020 8858 0123",
    latitude: 51.4780,
    longitude: 0.0000
  },
  {
    id: 23,
    name: "Tower Bridge Primary",
    type: "School/Nursery",
    address: "34 Tooley Street, London, SE1 2QN",
    contact: "020 7403 1234",
    latitude: 51.5040,
    longitude: 0.0800
  },
  {
    id: 24,
    name: "Hackney Community School",
    type: "School/Nursery",
    address: "12 Broadway Market, London, E8 4QJ",
    contact: "020 8525 2345",
    latitude: 51.5430,
    longitude: 0.0560
  },
  
  // Dentist Services (10+)
  {
    id: 25,
    name: "Westminster Dental Practice",
    type: "Dentist",
    address: "45 Victoria Street, London, SW1E 6QT",
    contact: "020 7222 3456",
    latitude: 51.4955,
    longitude: 0.1355
  },
  {
    id: 26,
    name: "Central London Dental Care",
    type: "Dentist",
    address: "123 Regent Street, London, W1B 4EW",
    contact: "020 7434 4567",
    latitude: 51.5100,
    longitude: 0.1400
  },
  {
    id: 27,
    name: "Thames Dental Clinic",
    type: "Dentist",
    address: "67 Blackfriars Road, London, SE1 8HA",
    contact: "020 7928 5678",
    latitude: 51.5080,
    longitude: 0.1000
  },
  {
    id: 28,
    name: "City Smile Dental",
    type: "Dentist",
    address: "34 Cheapside, London, EC2V 6AF",
    contact: "020 7606 6789",
    latitude: 51.5130,
    longitude: 0.0920
  },
  {
    id: 29,
    name: "Soho Dental Practice",
    type: "Dentist",
    address: "56 Wardour Street, London, W1D 6QL",
    contact: "020 7437 7890",
    latitude: 51.5125,
    longitude: 0.1325
  },
  {
    id: 30,
    name: "Marylebone Dental Care",
    type: "Dentist",
    address: "89 Marylebone Lane, London, W1U 2PA",
    contact: "020 7486 8901",
    latitude: 51.5190,
    longitude: 0.1510
  },
  {
    id: 31,
    name: "Camden Dental Surgery",
    type: "Dentist",
    address: "23 Camden High Street, London, NW1 7JE",
    contact: "020 7387 9012",
    latitude: 51.5410,
    longitude: 0.1310
  },
  {
    id: 32,
    name: "Islington Dental Practice",
    type: "Dentist",
    address: "45 Upper Street, London, N1 0PN",
    contact: "020 7359 0123",
    latitude: 51.5360,
    longitude: 0.1060
  },
  {
    id: 33,
    name: "Kings Cross Dental",
    type: "Dentist",
    address: "12 Caledonian Road, London, N1 9DX",
    contact: "020 7278 1234",
    latitude: 51.5310,
    longitude: 0.1210
  },
  {
    id: 34,
    name: "Hackney Dental Care",
    type: "Dentist",
    address: "78 Kingsland High Street, London, E8 2NS",
    contact: "020 8525 2345",
    latitude: 51.5440,
    longitude: 0.0570
  },
  {
    id: 35,
    name: "Tower Bridge Dental",
    type: "Dentist",
    address: "34 Bermondsey Street, London, SE1 3UD",
    contact: "020 7403 3456",
    latitude: 51.5030,
    longitude: 0.0810
  },
  {
    id: 36,
    name: "Greenwich Dental Practice",
    type: "Dentist",
    address: "12 Greenwich Church Street, London, SE10 9BJ",
    contact: "020 8858 4567",
    latitude: 51.4790,
    longitude: 0.0010
  },
  
  // Optician Services (10+)
  {
    id: 37,
    name: "Westminster Opticians",
    type: "Optician",
    address: "45 Victoria Street, London, SW1E 6QT",
    contact: "020 7222 5678",
    latitude: 51.4952,
    longitude: 0.1352
  },
  {
    id: 38,
    name: "Central London Vision Care",
    type: "Optician",
    address: "123 Oxford Street, London, W1D 2HX",
    contact: "020 7636 6789",
    latitude: 51.5155,
    longitude: 0.1415
  },
  {
    id: 39,
    name: "Thames Eye Care",
    type: "Optician",
    address: "67 London Bridge Street, London, SE1 9RT",
    contact: "020 7403 7890",
    latitude: 51.5060,
    longitude: 0.0850
  },
  {
    id: 40,
    name: "City Opticians",
    type: "Optician",
    address: "34 Leadenhall Street, London, EC3V 1LR",
    contact: "020 7626 8901",
    latitude: 51.5140,
    longitude: 0.0830
  },
  {
    id: 41,
    name: "Covent Garden Opticians",
    type: "Optician",
    address: "56 James Street, London, WC2E 8BT",
    contact: "020 7836 9012",
    latitude: 51.5120,
    longitude: 0.1240
  },
  {
    id: 42,
    name: "Soho Vision Centre",
    type: "Optician",
    address: "23 Frith Street, London, W1D 4RF",
    contact: "020 7437 0123",
    latitude: 51.5135,
    longitude: 0.1325
  },
  {
    id: 43,
    name: "Regent's Park Opticians",
    type: "Optician",
    address: "89 Great Portland Street, London, W1W 7LT",
    contact: "020 7486 1234",
    latitude: 51.5210,
    longitude: 0.1430
  },
  {
    id: 44,
    name: "Camden Eye Care",
    type: "Optician",
    address: "45 Camden Road, London, NW1 9DP",
    contact: "020 7387 2345",
    latitude: 51.5425,
    longitude: 0.1285
  },
  {
    id: 45,
    name: "Islington Opticians",
    type: "Optician",
    address: "23 Upper Street, London, N1 0PN",
    contact: "020 7359 3456",
    latitude: 51.5355,
    longitude: 0.1055
  },
  {
    id: 46,
    name: "Kings Cross Vision",
    type: "Optician",
    address: "56 Pentonville Road, London, N1 9HF",
    contact: "020 7278 4567",
    latitude: 51.5305,
    longitude: 0.1225
  },
  {
    id: 47,
    name: "Hackney Opticians",
    type: "Optician",
    address: "12 Mare Street, London, E8 4RT",
    contact: "020 8525 5678",
    latitude: 51.5455,
    longitude: 0.0555
  },
  {
    id: 48,
    name: "Tower Bridge Eye Care",
    type: "Optician",
    address: "34 Tower Bridge Road, London, SE1 3TW",
    contact: "020 7403 6789",
    latitude: 51.5042,
    longitude: 0.0752
  }
];

