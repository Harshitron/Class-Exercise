import React, { createContext, useContext, useReducer } from 'react';

const ListContext = createContext();

const initialState = {
  items: []
};

function listReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.payload] };
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((item, idx) => idx !== action.payload) };
    default:
      return state;
  }
}

export function ListProvider({ children }) {
  const [state, dispatch] = useReducer(listReducer, initialState);
  return (
    <ListContext.Provider value={{ state, dispatch }}>
      {children}
    </ListContext.Provider>
  );
}

export function useList() {
  return useContext(ListContext);
}
