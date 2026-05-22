const API = `https://fsa-crud-2aa9294fe819.herokuapp.com/api/2604-Adam/guests`;

/** Get a list of guests from the API */
export async function getGuests() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

/** Get a single guest from the API */
export async function getGuest(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
