import { getDoc, doc } from "firebase/firestore";
import dbFirestore from "../../component/auth/auth";

export const getFirestoreData = async (userId, branchNumber) => {
  const settingsRef = doc(dbFirestore, `${userId}${branchNumber}`, "settings");
  const settingsSnap = await getDoc(settingsRef);
  // Handle the response
};

export const getFirestorePowderData = async (userId, branchNumber) => {
  const powderRef = doc(dbFirestore, `${userId}${branchNumber}`, "powderSettings");
  const powderSnap = await getDoc(powderRef);
  // Handle the response
};
