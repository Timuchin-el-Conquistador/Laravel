export const PESEL_REGEX = /^\d{11}$/;
export const PASSWORD_CONTAINS_NUMBER_REGEX = /[0-9]/;
export const PASSWORD_CONTAINS_UPPERCASE_REGEX = /[A-Z]/;
export const PASSWORD_CONTAINS_LOWERCASE_REGEX = /[a-z]/;
export const PASSWORD_CONTAINS_SPECIAL_CHAR_REGEX = /[^A-Za-z0-9]/;
export const PASSWORD_ASCII_ONLY_REGEX = /^[\x20-\x7F]+$/;
export const NON_DIGIT_REGEX = /\D/g;
export const ALLOWED_REGEX = /^[0-9-]*$/;
export const POSTAL_CODE_REGEX = /^\d{2}-\d{3}$/;
export const STREET_NAME_REGEX =
  /^(?=.*[A-Za-z])[A-Za-z0-9'-]+(?: [A-Za-z0-9'-]+)*$/;
export const BUILDING_NUMBER_REGEX = /^[A-Za-z0-9/-]+$/;
export const CITY_REGEX = /^(?=.*[A-Za-z])[A-Za-z'-]+(?: [A-Za-z'-]+)*$/;
export const APARTMENT_NUMBER_REGEX = /^[A-Za-z0-9/-]+$/;
export const LATIN_WITH_SYMBOLS_REGEX = /^(?=.*[A-Za-z])[A-Za-z'-]+$/;
export const ALLOWED_SPECIAL_CHARACTERS_REGEX =
  /[~!?@#$%^&*_+()[\]{}></\\|"'.,:;]/;
export const ALLOWED_PASSWORD_CHARACTERS_REGEX =
  /^[A-Za-z0-9~!?@#$%^&*_+()[\]{}></\\|"'.,:;]+$/;
export const PHONE_NUMBER_REGEX = /^\+\d{11}$/;
export const EMAIL_DOMAIN_EXTENSION_REGEX = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
export const EMAIL_ALLOWED_CHARACTERS_REGEX =
  /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const COUNTRY_REGEX = /^[A-Za-z'\- ]+$/;
export const ID_NUMBER_REGEX = /^[A-Z0-9]+$/;
export const NUMBER_REGEX = /[^0-9]/;
