// Local display form, as the client typed it at signup.
export const CURRENT_USER_PHONE_LOCAL = "70 118 28 18";
// Full display form with country code.
export const CURRENT_USER_PHONE_DISPLAY = `+221 ${CURRENT_USER_PHONE_LOCAL}`;
// E.164-style digits only, for wa.me / sms: deep links.
export const CURRENT_USER_PHONE_E164 = `221${CURRENT_USER_PHONE_LOCAL.replace(/\s+/g, "")}`;

const currentUser = {
  firstName: "Moussa",
  lastName: "Ndiaye",
};

export function setCurrentUserName(firstName: string, lastName: string) {
  currentUser.firstName = firstName;
  currentUser.lastName = lastName;
}

export function getCurrentUserName() {
  return { firstName: currentUser.firstName, lastName: currentUser.lastName };
}
