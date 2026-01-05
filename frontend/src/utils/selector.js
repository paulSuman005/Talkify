import { createSelector } from "@reduxjs/toolkit";

const selectContacts = (state) => state.contacts?.contacts || [];
const selectSelectedFriend = (state) => state.chat?.selectedFriend || null;

export const getSelectedFriend = createSelector(
  [selectSelectedFriend, selectContacts],
  (selectedFriend, contacts) => {
    if (!selectedFriend) return null;

    const updatedFriend = contacts.find(c => c._id === selectedFriend._id);
    
    return updatedFriend || selectedFriend;
  }
);
