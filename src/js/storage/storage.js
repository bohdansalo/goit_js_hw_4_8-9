export const save = (key, value) => {
  try {
    const serializedState = JSON.stringify(value);

    localStorage.setItem(key, serializedState);
  } catch (error) {
    console.error("Erorr a save data storage", error);
  }
};

export const load = (key) => {
  try {
    const serializedState = localStorage.getItem(key);

    if (serializedState === null) {
      return undefined;
    } else {
      return JSON.parse(serializedState);
    }
  } catch (error) {
    console.error("Erorr a load data storage", error);
  }
};

export const remove = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Erorr a deleted data storage", error);
  }
};

export const clear = () => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error("Erorr a clear storage", error);
  }
};
