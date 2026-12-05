export interface ParkingPeriod {
  departureDate: string;
  departureTime: string;
  returnDate: string;
  returnTime: string;
  returnDateUnknown: boolean;
  returnFlightNumber: string;
  checkedBaggage: 'yes' | 'no';
}

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyCode: string;
  carType: string;
  carBrand: string;
  carModel: string;
  registrationNumber: string;
}

export interface BookingData {
  period: ParkingPeriod;
  customer: CustomerDetails;
  carCareIds: string[];
  extraServiceIds: string[];
  termsAccepted: boolean;
  privacyAccepted: boolean;
  additionalInformation: string;
}
