
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatched Action:", action.type);

  const result = next(action);

  console.log("Updated Redux State:", store.getState());

  return result;
};

export default loggerMiddleware;
