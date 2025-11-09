import { MOCK } from '@/mock/mock';
import { sleep } from "../utils";
import { parseRawDataToListing } from '../utils/parsers';

export const getHome = async () => {
  await sleep(5000);
  const properties = parseRawDataToListing(MOCK['PROPERTIES'])
  const cars = parseRawDataToListing(MOCK['CARS'])
  const phones = parseRawDataToListing(MOCK['PHONES'])

  return {
    BANNERS: MOCK['BANNERS'],
    PROPERTIES: properties,
    CARS: cars,
    PHONES: phones
  };
};
